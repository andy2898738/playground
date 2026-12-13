(()=>{var lr=[{id:"furn_bed",name:"\u6696\u85CD\u7761\u888B\u5E8A",icon:"\u{1F6CF}\uFE0F",price:0,desc:"\u521D\u671F\u8D08\u9001\u7684\u8212\u9069\u6C42\u751F\u7761\u888B\u3002"},{id:"furn_rug",name:"\u6696\u6A58\u7DE8\u7E54\u5730\u6BEF",icon:"\u{1F9F6}",price:0,desc:"\u92EA\u5728\u5E33\u7BF7\u4E2D\u592E\u7684\u6EAB\u6696\u5730\u6BEF\u3002"},{id:"furn_lantern",name:"\u9B54\u6676\u71DF\u71C8\u67B6",icon:"\u{1F3EE}",price:60,desc:"\u6563\u767C\u9752\u91D1\u5FAE\u5149\u7684\u9B54\u6676\u7ACB\u71C8\u3002"},{id:"furn_table",name:"\u539F\u6728\u5C0F\u8336\u51E0",icon:"\u{1FA91}",price:80,desc:"\u64FA\u653E\u8336\u676F\u8207\u7B46\u8A18\u7684\u5BE6\u6728\u5C0F\u684C\u3002"},{id:"furn_plant",name:"\u7FE0\u7DA0\u76C6\u683D",icon:"\u{1FAB4}",price:50,desc:"\u70BA\u5E33\u7BF7\u589E\u6DFB\u751F\u6C23\u7684\u6D6E\u5CF6\u690D\u683D\u3002"},{id:"furn_trophy",name:"\u9EC3\u91D1\u9B54\u6676\u64FA\u98FE",icon:"\u{1F48E}",price:160,desc:"\u9583\u8000\u5962\u83EF\u5149\u8292\u7684\u5CF6\u5DBC\u7D00\u5FF5\u6C34\u6676\u3002"}],Nt={sweet_potato:{id:"sweet_potato",name:"\u5730\u74DC",seedName:"\u5730\u74DC\u82D7",icon:"\u{1F360}",seedPrice:0,growSec:600,sellPrice:12,feedBoost:.2,color:"#a84a7a",leafColor:"#579c68"},corn:{id:"corn",name:"\u7389\u7C73",seedName:"\u7389\u7C73\u7A2E\u5B50",icon:"\u{1F33D}",seedPrice:10,growSec:1500,sellPrice:24,feedBoost:.35,color:"#fbbf24",leafColor:"#579c68"},tomato:{id:"tomato",name:"\u756A\u8304",seedName:"\u756A\u8304\u7A2E\u5B50",icon:"\u{1F345}",seedPrice:20,growSec:3600,sellPrice:45,feedBoost:.5,color:"#ef4444",leafColor:"#3d7c54"},strawberry:{id:"strawberry",name:"\u6D77\u5CF6\u8349\u8393",seedName:"\u8349\u8393\u7A2E\u5B50",icon:"\u{1F353}",seedPrice:35,growSec:7200,sellPrice:75,feedBoost:.65,color:"#f43f5e",leafColor:"#4da365"},pumpkin:{id:"pumpkin",name:"\u9EC3\u91D1\u5357\u74DC",seedName:"\u5357\u74DC\u7A2E\u5B50",icon:"\u{1F383}",seedPrice:60,growSec:14400,sellPrice:130,feedBoost:.8,color:"#f97316",leafColor:"#3d7c54"}},Mt={chicken:{id:"chicken",name:"\u5C0F\u96DE",eggName:"\u5C0F\u96DE\u86CB",icon:"\u{1F423}",animalIcon:"\u{1F414}",eggPrice:25,hatchSec:900,growSec:2700,meatId:"meat_chicken",meatName:"\u751F\u96DE\u8089",meatIcon:"\u{1F357}",meatSellPrice:60,bodyColor:"#fff8e7",accentColor:"#e65239",scale:.72,favCrop:"corn",byproduct:{id:"prod_egg_chicken",name:"\u65B0\u9BAE\u96DE\u86CB",icon:"\u{1F95A}",sellPrice:22,intervalSec:720}},duck:{id:"duck",name:"\u5C0F\u9D28",eggName:"\u5C0F\u9D28\u86CB",icon:"\u{1F95A}",animalIcon:"\u{1F986}",eggPrice:45,hatchSec:1800,growSec:5400,meatId:"meat_duck",meatName:"\u751F\u9D28\u8089",meatIcon:"\u{1F356}",meatSellPrice:105,bodyColor:"#f7e07e",accentColor:"#eb8a2f",scale:.8,favCrop:"tomato",byproduct:{id:"prod_egg_duck",name:"\u65B0\u9BAE\u9D28\u86CB",icon:"\u{1F95A}\u2728",sellPrice:38,intervalSec:1080}},pig:{id:"pig",name:"\u5C0F\u8C6C",eggName:"\u5C0F\u8C6C\u86CB",icon:"\u{1FA77}",animalIcon:"\u{1F437}",eggPrice:75,hatchSec:2700,growSec:9e3,meatId:"meat_pig",meatName:"\u751F\u8C6C\u8089",meatIcon:"\u{1F953}",meatSellPrice:175,bodyColor:"#f7b2be",accentColor:"#de7c90",scale:.96,favCrop:"sweet_potato",byproduct:null},sheep:{id:"sheep",name:"\u5C0F\u7DBF\u7F8A",eggName:"\u7DBF\u7F8A\u86CB",icon:"\u{1F411}",animalIcon:"\u{1F411}",eggPrice:90,hatchSec:3e3,growSec:10800,meatId:"meat_sheep",meatName:"\u9BAE\u5AE9\u7F8A\u8089",meatIcon:"\u{1F356}",meatSellPrice:210,bodyColor:"#f8fafc",accentColor:"#cbd5e1",scale:.94,favCrop:"strawberry",byproduct:{id:"prod_wool",name:"\u84EC\u9B06\u7F8A\u6BDB",icon:"\u{1F9F6}",sellPrice:95,intervalSec:1680}},cow:{id:"cow",name:"\u5C0F\u725B",eggName:"\u5C0F\u725B\u86CB",icon:"\u{1F90D}",animalIcon:"\u{1F42E}",eggPrice:120,hatchSec:3600,growSec:14400,meatId:"meat_cow",meatName:"\u9802\u7D1A\u725B\u8089",meatIcon:"\u{1F969}",meatSellPrice:280,bodyColor:"#f5f5f5",accentColor:"#333333",scale:1.12,favCrop:"pumpkin",byproduct:{id:"prod_milk",name:"\u9999\u9187\u9BAE\u5976",icon:"\u{1F95B}",sellPrice:65,intervalSec:1440}}},Bi=[{id:"dish_roasted_sweet_potato",name:"\u70AD\u70E4\u5730\u74DC",icon:"\u{1F360}\u{1F525}",station:"campfire",ingredients:{crop_sweet_potato:1},sellPrice:20,desc:"\u71DF\u706B\u6162\u70E4\u51FA\u7684\u871C\u9999\u5730\u74DC\uFF0C\u7834\u7522\u7FFB\u8EAB\u795E\u7269\u3002"},{id:"dish_butter_corn",name:"\u5976\u6CB9\u70E4\u7389\u7C73",icon:"\u{1F33D}\u{1F525}",station:"campfire",ingredients:{crop_corn:1},sellPrice:40,desc:"\u7126\u9999\u751C\u8106\u7684\u71DF\u706B\u70E4\u7389\u7C73\u3002"},{id:"dish_grilled_chicken",name:"\u70AD\u70E4\u96DE\u817F\u6392",icon:"\u{1F357}\u{1F525}",station:"campfire",ingredients:{meat_chicken:1},sellPrice:95,desc:"\u5916\u76AE\u9165\u8106\u3001\u8089\u6C41\u98FD\u6EFF\u7684\u76F4\u706B\u70E4\u96DE\u817F\u3002"},{id:"dish_omelet",name:"\u6D77\u5CF6\u5AE9\u714E\u86CB\u6372",icon:"\u{1F373}\u{1F345}",station:"campfire",ingredients:{prod_egg_chicken:1,crop_tomato:1},sellPrice:85,desc:"\u65B0\u9BAE\u96DE\u86CB\u642D\u914D\u591A\u6C41\u756A\u8304\u714E\u51FA\u7684\u91D1\u9EC3\u86CB\u6372\u3002"},{id:"dish_tomato_soup",name:"\u7FA9\u5F0F\u756A\u8304\u6FC3\u6E6F",icon:"\u{1F345}\u{1F372}",station:"kitchen",ingredients:{crop_tomato:1},sellPrice:75,desc:"\u9178\u751C\u6FC3\u90C1\u7684\u9444\u9435\u934B\u71C9\u6E6F\u3002"},{id:"dish_salted_duck_egg",name:"\u9EC3\u91D1\u9E79\u9D28\u86CB",icon:"\u{1F95A}\u{1F525}",station:"kitchen",ingredients:{prod_egg_duck:1},sellPrice:65,desc:"\u6CB9\u9999\u8D77\u6C99\u7684\u79D8\u88FD\u6D77\u5CF6\u9E79\u9D28\u86CB\u3002"},{id:"dish_strawberry_jam",name:"\u6D77\u5CF6\u8349\u8393\u679C\u91AC",icon:"\u{1F353}\u{1FAD9}",station:"kitchen",ingredients:{crop_strawberry:1},sellPrice:125,desc:"\u624B\u5DE5\u6162\u71AC\u7684\u9999\u751C\u679C\u91AC\uFF0C\u78BC\u982D\u5546\u5E97\u71B1\u92B7\u4E2D\u3002"},{id:"dish_strawberry_milk",name:"\u6D77\u5CF6\u8349\u8393\u725B\u5976",icon:"\u{1F353}\u{1F95B}",station:"kitchen",ingredients:{prod_milk:1,crop_strawberry:1},sellPrice:185,desc:"\u9999\u9187\u9BAE\u5976\u8ABF\u548C\u9BAE\u751C\u8349\u8393\uFF0C\u71DF\u5730\u4EBA\u6C23\u98F2\u54C1\u3002"},{id:"dish_pumpkin_soup",name:"\u9EC3\u91D1\u5357\u74DC\u6FC3\u6E6F",icon:"\u{1F383}\u{1F372}",station:"kitchen",ingredients:{crop_pumpkin:1},sellPrice:220,desc:"\u7DBF\u5BC6\u9999\u6FC3\u7684\u9AD8\u7D1A\u91D1\u9EC3\u6E6F\u54C1\u3002"},{id:"dish_creamy_pumpkin_soup",name:"\u5976\u6CB9\u6FC3\u90C1\u5357\u74DC\u6E6F",icon:"\u{1F95B}\u{1F383}",station:"kitchen",ingredients:{prod_milk:1,crop_pumpkin:1},sellPrice:280,desc:"\u52A0\u5165\u9BAE\u5976\u71AC\u716E\u7684\u6975\u81F4\u6FC3\u90C1\u5357\u74DC\u6E6F\u3002"},{id:"dish_roast_duck",name:"\u8106\u76AE\u70E4\u9D28",icon:"\u{1F986}\u{1F525}",station:"kitchen",ingredients:{meat_duck:1},sellPrice:165,desc:"\u6CB9\u4EAE\u9165\u8106\u7684\u79D8\u88FD\u6D77\u5CF6\u70E4\u9D28\u3002"},{id:"dish_smoked_bacon",name:"\u7159\u71FB\u57F9\u6839\u6392",icon:"\u{1F953}\u2728",station:"kitchen",ingredients:{meat_pig:1},sellPrice:280,desc:"\u679C\u6728\u7159\u71FB\u539A\u5207\u8C5A\u8089\uFF0C\u9999\u6C23\u56DB\u6EA2\u3002"},{id:"dish_roast_lamb",name:"\u8FF7\u8FED\u9999\u70E4\u7F8A\u6392",icon:"\u{1F356}\u{1F33F}",station:"kitchen",ingredients:{meat_sheep:1},sellPrice:340,desc:"\u5916\u7126\u88E1\u5AE9\u7684\u6D77\u5CF6\u9999\u8349\u70E4\u7F8A\u6392\u3002"},{id:"dish_charcoal_steak",name:"\u539A\u5207\u70AD\u70E4\u725B\u6392",icon:"\u{1F969}\u{1F525}",station:"kitchen",ingredients:{meat_cow:1},sellPrice:450,desc:"\u4E94\u661F\u7D1A\u4E3B\u5EDA\u706B\u5019\u714E\u70E4\u7684\u9802\u7D1A\u725B\u6392\u3002"},{id:"dish_chicken_corn_soup",name:"\u9109\u6751\u96DE\u8089\u6FC3\u6E6F",icon:"\u{1F372}\u{1F357}",station:"kitchen",ingredients:{crop_corn:1,meat_chicken:1},sellPrice:150,desc:"\u7389\u7C73\u8207\u96DE\u8089\u4EA4\u7E54\u7684\u6696\u80C3\u62DB\u724C\u6E6F\u3002"},{id:"dish_pumpkin_pork",name:"\u9EC3\u91D1\u5357\u74DC\u7099\u71D2\u8C5A\u6392",icon:"\u{1F383}\u{1F953}",station:"kitchen",ingredients:{crop_pumpkin:1,meat_pig:1},sellPrice:560,desc:"\u5357\u74DC\u6CE5\u642D\u914D\u7126\u9999\u8C5A\u6392\uFF0C\u9AD8\u50F9\u5BB4\u5BA2\u4F73\u991A\u3002"},{id:"dish_beef_tomato_stew",name:"\u7D05\u9152\u756A\u8304\u71C9\u725B\u8089",icon:"\u{1F345}\u{1F969}",station:"kitchen",ingredients:{crop_tomato:1,meat_cow:1},sellPrice:580,desc:"\u71DF\u5730\u6700\u9AD8\u968E\u6599\u7406\uFF01\u5165\u53E3\u5373\u5316\u7684\u6975\u54C1\u71C9\u8089\u3002"}],nt={};Object.values(Nt).forEach(s=>{nt[`seed_${s.id}`]={id:`seed_${s.id}`,name:s.seedName,icon:`${s.icon}\u{1F331}`,category:"seed",cropId:s.id,buyPrice:s.seedPrice,sellPrice:0},nt[`crop_${s.id}`]={id:`crop_${s.id}`,name:s.name,icon:s.icon,category:"crop",cropId:s.id,sellPrice:s.sellPrice,feedBoost:s.feedBoost}});Object.values(Mt).forEach(s=>{nt[`egg_${s.id}`]={id:`egg_${s.id}`,name:s.eggName,icon:s.icon,category:"egg",animalId:s.id,buyPrice:s.eggPrice,sellPrice:Math.floor(s.eggPrice*.5)},nt[s.meatId]={id:s.meatId,name:s.meatName,icon:s.meatIcon,category:"meat",animalId:s.id,sellPrice:s.meatSellPrice},s.byproduct&&(nt[s.byproduct.id]={id:s.byproduct.id,name:s.byproduct.name,icon:s.byproduct.icon,category:"byproduct",animalId:s.id,sellPrice:s.byproduct.sellPrice})});Bi.forEach(s=>{nt[s.id]={id:s.id,name:s.name,icon:s.icon,category:"dish",sellPrice:s.sellPrice}});var Kn=[{id:"kitchen",name:"\u89E3\u9396\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",price:450,desc:"\u5728\u71DF\u706B\u65C1\u67B6\u8A2D\u6599\u7406\u53F0\uFF0C\u89E3\u9396\u9AD8\u50F9\u6E6F\u54C1\u3001\u70E4\u9D28\u3001\u725B\u6392\u8207\u8907\u5408\u8C6A\u83EF\u6599\u7406\uFF01"},{id:"farm_9",name:"\u64F4\u5145\u8FB2\u5730\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:500,desc:"\u958B\u58BE\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u4E00\u6B21\u7A2E\u690D 9 \u683C\u4F5C\u7269\u3002"},{id:"farm_12",name:"\u64F4\u5145\u8FB2\u5730\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:1200,requires:"farm_9",desc:"\u89E3\u9396\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\uFF0C\u6253\u9020\u9AD8\u6548\u8FB2\u5834\u3002"},{id:"farm_greenhouse",name:"\u6649\u7D1A\u6EAB\u5BA4\u8FB2\u7530\uFF08\u7B2C\u4E00\u8FB2\u7530\u52A0\u901F 35%\uFF09",icon:"\u{1F33F}",price:2800,requires:"farm_12",desc:"\u70BA\u7B2C\u4E00\u8FB2\u7530\u642D\u8A2D\u6046\u6EAB\u73BB\u7483\u6EAB\u5BA4\uFF0C\u7B2C\u4E00\u8FB2\u7530\u4F5C\u7269\u6210\u9577\u52A0\u901F 35%\uFF08\u53EF\u8207\u6F86\u6C34\u758A\u52A0\uFF09\uFF01"},{id:"farm2_unlock",name:"\u958B\u95E2\u7B2C\u4E8C\u8FB2\u7530\uFF08\u89E3\u9396 6 \u683C\uFF09",icon:"\u{1F33E}\u2728",price:1500,desc:"\u5728\u7A7A\u5CF6\u5317\u5074\u7368\u7ACB\u958B\u95E2\u7B2C\u4E8C\u5EA7\u8FB2\u7530\uFF0C\u984D\u5916\u7372\u5F97 6 \u683C\u53EF\u8015\u4F5C\u571F\u5730\uFF08\u8207\u7B2C\u4E00\u8FB2\u7530\u4E92\u4E0D\u5F71\u97FF\uFF09\uFF01"},{id:"farm2_9",name:"\u64F4\u5145\u7B2C\u4E8C\u8FB2\u7530\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:2200,requires:"farm2_unlock",desc:"\u958B\u58BE\u7B2C\u4E8C\u8FB2\u7530\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u64F4\u5145\u81F3 9 \u683C\u4F5C\u7269\u3002"},{id:"farm2_12",name:"\u64F4\u5145\u7B2C\u4E8C\u8FB2\u7530\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:3200,requires:"farm2_9",desc:"\u89E3\u9396\u7B2C\u4E8C\u8FB2\u7530\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\u3002"},{id:"farm2_greenhouse",name:"\u6649\u7D1A\u7B2C\u4E8C\u6EAB\u5BA4\u8FB2\u7530\uFF08\u7B2C\u4E8C\u8FB2\u7530\u52A0\u901F 35%\uFF09",icon:"\u{1F33F}\u2728",price:4500,requires:"farm2_12",desc:"\u70BA\u7B2C\u4E8C\u8FB2\u7530\u642D\u8A2D\u6046\u6EAB\u73BB\u7483\u6EAB\u5BA4\uFF0C\u7B2C\u4E8C\u8FB2\u7530\u4F5C\u7269\u6210\u9577\u52A0\u901F 35%\uFF08\u53EF\u8207\u6F86\u6C34\u758A\u52A0\uFF09\uFF01"},{id:"pen_6",name:"\u64F4\u5145\u52D5\u7269\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:750,desc:"\u64F4\u5927\u7B2C\u4E00\u7267\u5834\u570D\u6B04\u8207\u8A2D\u65BD\uFF0C\u540C\u6642\u5B75\u5316\u8207\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"pen_9",name:"\u6649\u7D1A\u5927\u578B\u7267\u5834\uFF086 \u2192 9 \u96BB\uFF09",icon:"\u{1F33E}\u{1F3E1}",price:1800,requires:"pen_6",desc:"\u5927\u5E45\u64F4\u5EFA\u7B2C\u4E00\u7267\u5834\u8349\u5730\u8207\u570D\u6B04\u7A7A\u9593\uFF0C\u6700\u591A\u540C\u6642\u98FC\u990A 9 \u96BB\u52D5\u7269\uFF01"},{id:"pen_nursery",name:"\u6649\u7D1A\u6046\u6EAB\u751F\u614B\u7267\u5834\uFF08\u7B2C\u4E00\u7267\u5834\u52A0\u901F 35%\uFF09",icon:"\u{1F31F}",price:3500,requires:"pen_9",desc:"\u70BA\u7B2C\u4E00\u7267\u5834\u642D\u8A2D\u6046\u6EAB\u80B2\u5E7C\u68DA\uFF0C\u7B2C\u4E00\u7267\u5834\u52D5\u7269\u5B75\u5316\u8207\u6210\u9577\u901F\u5EA6\u63D0\u5347 35%\uFF01"},{id:"pen2_unlock",name:"\u64F4\u5EFA\u7B2C\u4E8C\u7267\u5834\uFF08\u89E3\u9396 3 \u96BB\uFF09",icon:"\u{1F3E1}\u2728",price:2e3,desc:"\u5728\u7A7A\u5CF6\u5357\u5074\u8349\u5730\u7368\u7ACB\u64F4\u5EFA\u7B2C\u4E8C\u5EA7\u7267\u5834\uFF0C\u984D\u5916\u7372\u5F97 3 \u96BB\u52D5\u7269\u98FC\u990A\u7A7A\u9593\uFF08\u8207\u7B2C\u4E00\u7267\u5834\u4E92\u4E0D\u5F71\u97FF\uFF09\uFF01"},{id:"pen2_6",name:"\u64F4\u5145\u7B2C\u4E8C\u7267\u5834\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:2800,requires:"pen2_unlock",desc:"\u64F4\u5927\u7B2C\u4E8C\u7267\u5834\u570D\u6B04\u8207\u8A2D\u65BD\uFF0C\u7B2C\u4E8C\u7267\u5834\u53EF\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"pen2_9",name:"\u6649\u7D1A\u7B2C\u4E8C\u5927\u578B\u7267\u5834\uFF086 \u2192 9 \u96BB\uFF09",icon:"\u{1F33E}\u{1F3E1}",price:4e3,requires:"pen2_6",desc:"\u64F4\u5EFA\u7B2C\u4E8C\u7267\u5834\u8349\u5730\u7A7A\u9593\uFF0C\u7B2C\u4E8C\u7267\u5834\u6700\u591A\u540C\u6642\u98FC\u990A 9 \u96BB\u52D5\u7269\uFF01"},{id:"pen2_nursery",name:"\u6649\u7D1A\u7B2C\u4E8C\u6046\u6EAB\u7267\u5834\uFF08\u7B2C\u4E8C\u7267\u5834\u52A0\u901F 35%\uFF09",icon:"\u{1F31F}\u2728",price:5500,requires:"pen2_9",desc:"\u70BA\u7B2C\u4E8C\u7267\u5834\u642D\u8A2D\u6046\u6EAB\u80B2\u5E7C\u8A2D\u65BD\uFF0C\u7B2C\u4E8C\u7267\u5834\u52D5\u7269\u5B75\u5316\u8207\u6210\u9577\u901F\u5EA6\u63D0\u5347 35%\uFF01"},{id:"chest_40",name:"\u5347\u7D1A\u5E33\u7BF7\u5132\u7269\u7BB1\uFF0820 \u2192 40 \u683C\uFF09",icon:"\u{1F4E6}",price:350,desc:"\u64F4\u5145\u5E33\u7BF7\u5167\u7684\u5132\u7269\u7BB1\u5BB9\u91CF\uFF0C\u56E4\u7A4D\u66F4\u591A\u73CD\u8CB4\u98DF\u6750\u8207\u6599\u7406\u3002"},{id:"chest_60",name:"\u64F4\u5EFA\u5927\u578B\u5132\u7269\u7BB1\uFF0840 \u2192 60 \u683C\uFF09",icon:"\u{1F4E6}",price:800,requires:"chest_40",desc:"\u52A0\u88DD\u96D9\u5C64\u5BE6\u6728\u5132\u7269\u6AC3\uFF0C\u5BB9\u91CF\u63D0\u5347\u81F3 60 \u683C\u3002"},{id:"chest_80",name:"\u5347\u7D1A\u8C6A\u83EF\u5132\u7269\u5EAB\uFF0860 \u2192 80 \u683C\uFF09",icon:"\u{1F5C4}\uFE0F",price:1500,requires:"chest_60",desc:"\u6253\u9020\u5206\u985E\u4FDD\u9BAE\u5132\u7269\u5EAB\uFF0C\u8F15\u9B06\u5B58\u653E 80 \u4EF6\u7269\u8CC7\u3002"},{id:"chest_100",name:"\u6649\u7D1A\u7D42\u6975\u9B54\u6676\u5009\u5EAB\uFF0880 \u2192 100 \u683C\uFF09",icon:"\u{1F48E}\u{1F4E6}",price:2500,requires:"chest_80",desc:"\u6CE8\u5165\u9B54\u6676\u4FDD\u9BAE\u6280\u8853\u7684\u9802\u7D1A\u5009\u5EAB\uFF0C\u6700\u5927\u5BB9\u91CF\u64F4\u5145\u81F3 100 \u683C\uFF01"},{id:"tent_lv2",name:"\u5347\u7D1A\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7\uFF08Lv.1 \u2192 Lv.2\uFF09",icon:"\u26FA",price:2500,requires:["farm_9","pen_6"],desc:"\u689D\u4EF6\uFF1A\u7B2C\u4E00\u8FB2\u7530 9 \u683C + \u7B2C\u4E00\u7267\u5834 6 \u96BB\u3002\u5347\u7D1A\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +30 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +5%\u3011\uFF01"},{id:"tent_lv3",name:"\u6539\u5EFA\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B\uFF08Lv.2 \u2192 Lv.3\uFF09",icon:"\u{1FAB5}",price:6500,requires:["tent_lv2","farm2_unlock","pen2_unlock"],desc:"\u689D\u4EF6\uFF1ALv.2 \u5927\u5E33\u7BF7 + \u7B2C\u4E8C\u8FB2\u7530 + \u7B2C\u4E8C\u7267\u5834\u3002\u6539\u5EFA\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +80 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +12%\u3011\uFF01"},{id:"tent_lv4",name:"\u6649\u7D1A\u77F3\u780C\u838A\u5712\u5B85\u90B8\uFF08Lv.3 \u2192 Lv.4\uFF09",icon:"\u{1F3F0}",price:15e3,requires:["tent_lv3","farm_greenhouse","pen_nursery"],desc:"\u689D\u4EF6\uFF1ALv.3 \u5C0F\u5C4B + \u7B2C\u4E00\u6EAB\u5BA4 + \u7B2C\u4E00\u6046\u6EAB\u7267\u5834\u3002\u6649\u7D1A\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +200 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +25%\u3011\uFF01"}],Xl=[{id:"tent_group",name:"\u5E33\u7BF7\u8207\u5C0F\u5C4B\u5347\u7D1A",icon:"\u26FA",steps:["tent_lv2","tent_lv3","tent_lv4"]},{id:"kitchen_group",name:"\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",steps:["kitchen"]},{id:"farm_group",name:"\u7B2C\u4E00\u8FB2\u7530\u64F4\u5145\u8207\u6EAB\u5BA4",icon:"\u{1F33E}",steps:["farm_9","farm_12","farm_greenhouse"]},{id:"farm2_group",name:"\u7B2C\u4E8C\u8FB2\u7530\u958B\u767C\u8207\u6EAB\u5BA4",icon:"\u{1F33E}\u2728",steps:["farm2_unlock","farm2_9","farm2_12","farm2_greenhouse"]},{id:"pen_group",name:"\u7B2C\u4E00\u7267\u5834\u64F4\u5EFA\u8207\u6046\u6EAB",icon:"\u{1F3E1}",steps:["pen_6","pen_9","pen_nursery"]},{id:"pen2_group",name:"\u7B2C\u4E8C\u7267\u5834\u958B\u767C\u8207\u6046\u6EAB",icon:"\u{1F3E1}\u2728",steps:["pen2_unlock","pen2_6","pen2_9","pen2_nursery"]},{id:"chest_group",name:"\u5E33\u7BF7\u5132\u7269\u7BB1\u64F4\u5BB9",icon:"\u{1F4E6}",steps:["chest_40","chest_60","chest_80","chest_100"]}];function Qt(s){let e=Math.max(0,Math.ceil(s));if(e<=0)return"\u5DF2\u5B8C\u6210";let t=Math.floor(e/3600),n=Math.floor(e%3600/60),i=e%60;return t>0?`${t}\u6642${n>0?n+"\u5206":""}`:n>0?`${n}\u5206${i>0&&n<5?i+"\u79D2":""}`:`${i}\u79D2`}var yu="tower_camp_v3_";function $l(){return{version:3,ownedFurniture:["furn_bed","furn_rug"],placedFurniture:["furn_bed","furn_rug"],upgrades:[],plots:Array.from({length:24},(s,e)=>({index:e,cropId:null,plantedAt:0,watered:!1})),incubators:[],animals:[],bag:{seed_sweet_potato:3,egg_chicken:1},chest:{},stats:{totalEarned:0,harvestedCrops:0,cookedDishes:0,raisedAnimals:0},updatedAt:0}}function jl(s){let e=$l();if(!s||typeof s!="object")return e;let t=Array.from({length:24},(r,a)=>{let o=Array.isArray(s.plots)&&s.plots[a]?s.plots[a]:null;return{index:a,cropId:o&&Nt[o.cropId]?o.cropId:null,plantedAt:o&&Number(o.plantedAt)||0,watered:!!(o&&o.watered)}}),n=new Set([...e.ownedFurniture,...Array.isArray(s.ownedFurniture)?s.ownedFurniture:[]]),i=Array.isArray(s.placedFurniture)?[...new Set(s.placedFurniture)].filter(r=>lr.some(a=>a.id===r)):[...e.placedFurniture];return{version:3,ownedFurniture:[...n],placedFurniture:i,upgrades:Array.isArray(s.upgrades)?[...new Set(s.upgrades)]:[],plots:t,incubators:Array.isArray(s.incubators)?s.incubators.filter(r=>r&&Mt[r.animalId]):[],animals:Array.isArray(s.animals)?s.animals.filter(r=>r&&Mt[r.animalId]):[],bag:s.bag&&typeof s.bag=="object"?{...s.bag}:{...e.bag},chest:s.chest&&typeof s.chest=="object"?{...s.chest}:{},stats:{...e.stats,...s.stats||{}},lastTentClaimAt:Number(s.lastTentClaimAt)||0,tentLayout:s.tentLayout&&typeof s.tentLayout=="object"?s.tentLayout:null,updatedAt:Number(s.updatedAt)||0}}var cr=class{constructor(){this.isEmbedded=window.parent&&window.parent!==window,this.isAuthenticated=!1,this.playerId="",this.guestId="guest",this.nickname="\u6C42\u751F\u5192\u96AA\u8005",this.coins=100,this.logs=[],this.skyMode="day",this.camp=$l(),this.listeners=new Set,this.toastListeners=new Set,this._syncTimer=null,this._lastCampMutationAt=0,this._lastSyncReason="",this._sessionInitialized=!1,this._loadLocalFallback(),this._setupBridge()}_storageKey(){return`${yu}${this.playerId||this.guestId||"local"}`}_loadLocalFallback(){try{let e=localStorage.getItem(this._storageKey());if(e){let t=JSON.parse(e);t.camp&&(this.camp=jl(t.camp)),Number.isFinite(Number(t.coins))&&(this.coins=Math.max(0,Math.round(Number(t.coins)))),t.nickname&&(this.nickname=String(t.nickname))}}catch{}}_saveLocal(){try{localStorage.setItem(this._storageKey(),JSON.stringify({coins:this.coins,nickname:this.nickname,camp:this.camp,updatedAt:Date.now()}))}catch{}}_setupBridge(){try{window.parent&&window.parent.document&&window.parent.document.body.classList.contains("day-mode")&&(this.skyMode="day")}catch{}if(window.addEventListener("message",e=>{let t=e&&e.data;if(!(!t||typeof t!="object"))if(t.type==="TOWER_SESSION_SNAPSHOT"){let n=`${this.isAuthenticated?"auth":"guest"}:${this.playerId||this.guestId||"local"}`;this.isAuthenticated=!!t.isAuthenticated,this.playerId=t.playerId||"",this._hasAuthSnapshot=!!(t.isAuthenticated&&t.playerId),this.guestId=t.guestId||"guest";let i=`${this.isAuthenticated?"auth":"guest"}:${this.playerId||this.guestId||"local"}`,r=!this._sessionInitialized||n!==i;(t.skyMode==="day"||t.skyMode==="night")&&(this.skyMode=t.skyMode);let a=t.playerData||{};if(Number.isFinite(Number(a.coins))&&(this.coins=Math.max(0,Math.round(Number(a.coins)))),a.nickname&&(this.nickname=String(a.nickname)),typeof a.lastClaimDate=="string"&&(this.lastClaimDate=a.lastClaimDate),Array.isArray(a.logs)&&(this.logs=a.logs.slice(0,30)),!(!r&&(!!this._syncTimer||Date.now()-(this._lastCampMutationAt||0)<2500)))if(a.camp){let l=jl(a.camp),c=Number(this.camp&&this.camp.updatedAt)||0,h=Number(l.updatedAt)||0;(r||h>=c)&&(this.camp=l)}else r&&this._loadLocalFallback();this._sessionInitialized=!0,this._saveLocal(),this.emit()}else t.type==="TOWER_HUB_BADGES"&&(Number.isFinite(Number(t.unreadSocial))&&(this.unreadSocial=Math.max(0,Number(t.unreadSocial))),Number.isFinite(Number(t.onlineCount))&&(this.onlineCount=Math.max(0,Number(t.onlineCount))),this.emit())}),this.isEmbedded){window.addEventListener("pagehide",()=>{this._syncTimer&&this._flushSync()});try{window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}}}openHubModal(e){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_OPEN_MODAL",modal:e},"*");return}catch{}window.location.href="../index.html"}claimDaily(){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CLAIM_DAILY"},"*");return}catch{}this.toast("\u8ACB\u5F9E\u4E3B\u9801\u958B\u555F\u4EE5\u9818\u53D6\u6BCF\u65E5\u7C3D\u5230\uFF01")}claimRelief(){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CLAIM_RELIEF"},"*");return}catch{}this.toast("\u8ACB\u5F9E\u4E3B\u9801\u958B\u555F\u4EE5\u9818\u53D6\u7834\u7522\u6551\u6FDF\u91D1\uFF01")}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}onToast(e){return this.toastListeners.add(e),()=>this.toastListeners.delete(e)}toast(e){this.toastListeners.forEach(t=>t(e))}emit(){this.listeners.forEach(e=>e(this))}_flushSync(){if(this._syncTimer&&(clearTimeout(this._syncTimer),this._syncTimer=null),!!this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:this.coins,nickname:this.nickname,logs:this.logs.slice(0,30),camp:this.camp,fromAuth:!!this._hasAuthSnapshot,expectedPlayerId:this.playerId||"",persistCloud:!!this._hasAuthSnapshot,reason:this._lastSyncReason||""},"*")}catch{}}persist(e=""){let t=Date.now();this._lastCampMutationAt=t,this._lastSyncReason=e,this.camp&&typeof this.camp=="object"&&(this.camp.updatedAt=Math.max(t,(Number(this.camp.updatedAt)||0)+1)),this._saveLocal(),this.emit(),this.isEmbedded&&(this._syncTimer&&clearTimeout(this._syncTimer),this._syncTimer=setTimeout(()=>this._flushSync(),120))}exitToLobby(){(this._hasAuthSnapshot||!this.isEmbedded)&&(this.persist("\u524D\u5F80\u7A7A\u5CF6\u5927\u5EF3\u7E3D\u89BD"),this._flushSync()),this.isEmbedded?window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"OVERVIEW"},"*"):window.location.href="../index.html"}flyToFloor(e){(this._hasAuthSnapshot||!this.isEmbedded)&&(this.persist(`\u642D\u4E58\u98DB\u8247\u524D\u5F80 ${e}`),this._flushSync()),this.isEmbedded?window.parent.postMessage({type:"TOWER_SWITCH_FLOOR",targetFloor:e},"*"):window.location.href=`../index.html?floor=${encodeURIComponent(e)}`}addLog(e,t){let n={time:new Date().toLocaleTimeString("zh-TW",{hour12:!1,hour:"2-digit",minute:"2-digit"}),floor:"1F",delta:e,label:t};this.logs=[n,...this.logs||[]].slice(0,30)}mutateCoins(e,t=""){let n=Math.round(this.coins+e);return n<0?!1:(this.coins=n,e>0&&(this.camp.stats.totalEarned+=e),t&&this.addLog(e,t),this.persist(t),!0)}hasUpgrade(e){return this.camp.upgrades.includes(e)}hasSecondFarm(){return this.hasUpgrade("farm2_unlock")}hasSecondPen(){return this.hasUpgrade("pen2_unlock")}getFarm1UnlockedCount(){return this.hasUpgrade("farm_12")?12:this.hasUpgrade("farm_9")?9:6}getFarm2UnlockedCount(){return this.hasSecondFarm()?this.hasUpgrade("farm2_12")?12:this.hasUpgrade("farm2_9")?9:6:0}isPlotUnlocked(e){return e>=0&&e<12?e<this.getFarm1UnlockedCount():e>=12&&e<24?e-12<this.getFarm2UnlockedCount():!1}getUnlockedPlotCount(){return this.getFarm1UnlockedCount()+this.getFarm2UnlockedCount()}getPen1Capacity(){return this.hasUpgrade("pen_9")?9:this.hasUpgrade("pen_6")?6:3}getPen2Capacity(){return this.hasSecondPen()?this.hasUpgrade("pen2_9")?9:this.hasUpgrade("pen2_6")?6:3:0}getPenCapacity(){return this.getPen1Capacity()+this.getPen2Capacity()}getChestCapacity(){return this.hasUpgrade("chest_100")?100:this.hasUpgrade("chest_80")?80:this.hasUpgrade("chest_60")?60:this.hasUpgrade("chest_40")?40:20}getTentLevel(){return this.hasUpgrade("tent_lv4")?4:this.hasUpgrade("tent_lv3")?3:this.hasUpgrade("tent_lv2")?2:1}getTentBuffs(){let e=this.getTentLevel();return e===4?{level:4,name:"\u77F3\u780C\u838A\u5712\u5B85\u90B8",incomePerHour:200,maxHours:24,sellBonusPct:25}:e===3?{level:3,name:"\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B",incomePerHour:80,maxHours:12,sellBonusPct:12}:e===2?{level:2,name:"\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7",incomePerHour:30,maxHours:12,sellBonusPct:5}:{level:1,name:"\u5192\u96AA\u5E06\u5E03\u5E33\u7BF7",incomePerHour:0,maxHours:0,sellBonusPct:0}}getTentAccumulatedIncome(e=Date.now()){let t=this.getTentBuffs();if(t.incomePerHour<=0)return{coins:0,hours:0,maxCoins:0,...t};let n=Number(this.camp.lastTentClaimAt)||e,i=Math.min(t.maxHours,Math.max(0,(e-n)/36e5));return{coins:Math.floor(i*t.incomePerHour),hours:i,maxCoins:t.incomePerHour*t.maxHours,...t}}claimTentIncome(){let e=this.getTentAccumulatedIncome();return e.incomePerHour<=0?(this.toast("\u26FA \u5347\u7D1A\u81F3 Lv.2 \u5927\u5E33\u7BF7\u5373\u53EF\u958B\u555F\u56FA\u5B9A\u6536\u76CA\uFF01"),0):e.coins<=0?(this.toast(`\u23F3 \u76EE\u524D\u7D2F\u7A4D\u4E2D\uFF0C\u6BCF\u5C0F\u6642\u7522\u51FA +${e.incomePerHour} \u5E63\uFF01`),0):(this.camp.lastTentClaimAt=Date.now(),this.mutateCoins(e.coins,`\u5E33\u7BF7\u56FA\u5B9A\u6536\u76CA\uFF08Lv.${e.level}\uFF09`),this.toast(`\u{1F3E0} \u9818\u53D6\u71DF\u5730\u56FA\u5B9A\u6536\u76CA +${e.coins} \u5E63\uFF01`),e.coins)}getSellPriceWithBuff(e){let t=this.getTentBuffs().sellBonusPct;return Math.round(e*(1+t/100))}saveTentLayout(e){this.camp.tentLayout=e,this.persist("\u8ABF\u6574\u5E33\u7BF7\u5167\u88DD")}getTotalChestCount(){return Object.values(this.camp.chest).reduce((e,t)=>e+(Number(t)||0),0)}getTotalItemCount(e){return(this.camp.bag[e]||0)+(this.camp.chest[e]||0)}consumeItem(e,t=1){if(t<=0||this.getTotalItemCount(e)<t)return!1;let n=this.camp.bag[e]||0,i=Math.min(n,t),r=t-i;return i>0&&this.addItem("bag",e,-i),r>0&&this.addItem("chest",e,-r),!0}addItem(e,t,n=1){let i=e==="chest"?this.camp.chest:this.camp.bag;i[t]=(i[t]||0)+n,i[t]<=0&&delete i[t]}saveAvatar(e,t=!0){this.camp.avatar={...this.camp.avatar,...e},t&&(this.camp.created=!0),this.persist("\u66F4\u65B0\u89D2\u8272\u5916\u89C0"),this.toast("\u2728 \u89D2\u8272\u9020\u578B\u5DF2\u5132\u5B58\uFF01")}buyOrEquipOutfit(e,t){let i=(OUTFIT_SLOTS[e]||[]).find(a=>a.id===t);if(!i)return!1;let r=this.camp.ownedOutfits.includes(t);if(!r){if(this.coins<i.price)return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${i.price} \u5E63`),!1;this.mutateCoins(-i.price,`\u8CFC\u8CB7\u670D\u88DD\uFF1A${i.name}`),this.camp.ownedOutfits.push(t)}return this.camp.avatar[e]=t,this.persist("\u66F4\u63DB\u670D\u88DD"),this.toast(r?`\u{1F455} \u5DF2\u63DB\u4E0A\u300C${i.name}\u300D`:`\u{1F6CD}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u7A7F\u4E0A\u300C${i.name}\u300D\uFF01`),!0}buyOrToggleFurniture(e){let t=lr.find(r=>r.id===e);if(!t)return!1;if(!this.camp.ownedFurniture.includes(e))return this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.mutateCoins(-t.price,`\u8CFC\u8CB7\u5E33\u7BF7\u5BB6\u5177\uFF1A${t.name}`),this.camp.ownedFurniture.push(e),this.camp.placedFurniture.includes(e)||this.camp.placedFurniture.push(e),this.persist(`\u8CFC\u8CB7\u4E26\u64FA\u653E ${t.name}`),this.toast(`\u{1F6CB}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u64FA\u51FA\u300C${t.name}\u300D\uFF01`),!0);let i=this.camp.placedFurniture.indexOf(e);return i>=0?(this.camp.placedFurniture.splice(i,1),this.toast(`\u{1F4E6} \u5DF2\u6536\u8D77\u300C${t.name}\u300D`)):(this.camp.placedFurniture.push(e),this.toast(`\u2728 \u5DF2\u64FA\u51FA\u300C${t.name}\u300D`)),this.persist("\u8ABF\u6574\u5E33\u7BF7\u5E03\u7F6E"),!0}hasGreenhouse(){return this.hasUpgrade("farm_greenhouse")}hasGreenhouse2(){return this.hasUpgrade("farm2_greenhouse")}hasNursery(){return this.hasUpgrade("pen_nursery")}hasNursery2(){return this.hasUpgrade("pen2_nursery")}getPlotProgress(e,t=Date.now()){if(!e||!e.cropId)return{state:"empty",pct:0,remSec:0};let n=Nt[e.cropId],i=e.index>=12?this.hasGreenhouse2():this.hasGreenhouse(),r=1;i&&(r*=.65),e.watered&&(r*=.8);let a=n.growSec*r,o=Math.max(0,(t-e.plantedAt)/1e3),l=Math.min(1,o/a);return{state:l>=1?"ready":"growing",pct:l,remSec:Math.max(0,a-o)}}plantPlot(e,t){if(!this.isPlotUnlocked(e))return!1;let n=this.camp.plots[e],i=Nt[t];if(!n||!i||n.cropId)return!1;let r=`seed_${t}`;if(this.getTotalItemCount(r)>0)this.consumeItem(r,1);else if(i.seedPrice!==0)if(this.coins>=i.seedPrice)this.mutateCoins(-i.seedPrice,`\u8CFC\u8CB7\u4E26\u7A2E\u690D ${i.seedName}`);else return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF08\u9700 ${i.seedPrice} \u5E63\uFF09\uFF0C\u53EF\u5148\u7A2E\u514D\u8CBB\u7684\u{1F360}\u5730\u74DC\u56DE\u8840\uFF01`),!1;return n.cropId=t,n.plantedAt=Date.now(),n.watered=!1,this.persist(`\u7A2E\u690D ${i.name}`),this.toast(`\u{1F331} \u5DF2\u7A2E\u4E0B ${i.icon} ${i.name}\uFF01`),!0}waterPlot(e){let t=this.camp.plots[e];return!t||!t.cropId||t.watered?!1:(t.watered=!0,this.persist("\u8FB2\u5730\u6F86\u6C34"),this.toast("\u{1F4A7} \u6F86\u6C34\u5B8C\u6210\uFF01\u6210\u9577\u901F\u5EA6\u52A0\u5FEB 20%"),!0)}harvestPlot(e){let t=this.camp.plots[e];if(!t||!t.cropId||this.getPlotProgress(t).state!=="ready")return!1;let n=Nt[t.cropId];return this.addItem("bag",`crop_${n.id}`,1),t.cropId=null,t.plantedAt=0,t.watered=!1,this.camp.stats.harvestedCrops+=1,this.persist(`\u6536\u6210 ${n.name}`),this.toast(`\u{1F389} \u6536\u6210 ${n.icon} ${n.name} x1\uFF01`),!0}harvestAllReady(){let e=0,t=Date.now();for(let n=0;n<24;n++){if(!this.isPlotUnlocked(n))continue;let i=this.camp.plots[n];i.cropId&&this.getPlotProgress(i,t).state==="ready"&&(this.addItem("bag",`crop_${Nt[i.cropId].id}`,1),i.cropId=null,i.plantedAt=0,i.watered=!1,this.camp.stats.harvestedCrops+=1,e++)}return e>0?(this.persist("\u4E00\u9375\u6536\u6210\u8FB2\u4F5C\u7269"),this.toast(`\u{1F33E} \u4E00\u9375\u6536\u6210\u4E86 ${e} \u683C\u6210\u719F\u4F5C\u7269\uFF01`)):this.toast("\u{1F331} \u76EE\u524D\u9084\u6C92\u6709\u6210\u719F\u7684\u4F5C\u7269\u5594\uFF01"),e}canCook(e){return e.station==="kitchen"&&!this.hasUpgrade("kitchen")?!1:Object.entries(e.ingredients).every(([t,n])=>this.getTotalItemCount(t)>=n)}cookRecipe(e,t=!1){let n=Bi.find(i=>i.id===e);if(!n)return!1;if(n.station==="kitchen"&&!this.hasUpgrade("kitchen")){let i=Kn.find(r=>r.id==="kitchen")?.price??450;return this.toast(`\u{1F512} \u9700\u8981\u5148\u5728\u78BC\u982D\u5546\u5E97\u89E3\u9396\u300C\u6599\u7406\u53F0\u300D\uFF08${i} \u5E63\uFF09\uFF01`),!1}if(!this.canCook(n))return this.toast("\u{1F9FA} \u98DF\u6750\u4E0D\u8DB3\uFF0C\u5FEB\u53BB\u8FB2\u5730\u6216\u7267\u5834\u63A1\u6536\u5427\uFF01"),!1;if(Object.entries(n.ingredients).forEach(([i,r])=>this.consumeItem(i,r)),this.addItem("bag",n.id,1),this.camp.stats.cookedDishes+=1,t){let i=Math.max(5,Math.round(n.sellPrice*.25));this.mutateCoins(i,`\u5B8C\u7F8E\u706B\u5019\u52A0\u6210\uFF1A${n.name}`),this.toast(`\u2728 \u5B8C\u7F8E\u706B\u5019\uFF01\u505A\u51FA ${n.icon} ${n.name}\uFF0C\u984D\u5916\u7372\u5F97 +${i} \u5E63\u5C0F\u8CBB\uFF01`)}else this.persist(`\u6599\u7406 ${n.name}`),this.toast(`\u{1F373} \u6599\u7406\u5B8C\u6210\uFF1A${n.icon} ${n.name} x1\uFF01`);return!0}getCurrentAnimalSlotsUsed(){return this.camp.incubators.length+this.camp.animals.length}getPenSlotsUsed(e=1){let t=n=>(n.pen===2?2:1)===e;return this.camp.incubators.filter(t).length+this.camp.animals.filter(t).length}startIncubate(e,t=null){let n=Mt[e];if(!n)return!1;let i=t===2?2:t===1?1:null;if(i||(this.getPenSlotsUsed(1)<this.getPen1Capacity()?i=1:this.hasSecondPen()&&this.getPenSlotsUsed(2)<this.getPen2Capacity()?i=2:i=1),i===2&&!this.hasSecondPen())return!1;let r=i===2?this.getPen2Capacity():this.getPen1Capacity();if(this.getPenSlotsUsed(i)>=r)return this.toast(`\u{1F3E1} \u7B2C${i===2?"\u4E8C":"\u4E00"}\u7267\u5834\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${r} \u96BB\uFF09\uFF0C\u8ACB\u5148\u6536\u6210\u6216\u64F4\u5145\u570D\u6B04\uFF01`),!1;let a=`egg_${e}`;return this.getTotalItemCount(a)<=0?!1:(this.consumeItem(a,1),this.camp.incubators.push({uid:`egg_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:e,pen:i,startAt:Date.now()}),this.persist(`\u653E\u5165\u5B75\u5316\uFF1A${n.eggName}`),this.toast(`\u{1FABA} \u5DF2\u5C07 ${n.eggName} \u653E\u9032\u7B2C${i===2?"\u4E8C":"\u4E00"}\u7267\u5834\u5B75\u86CB\u5DE2\uFF01`),!0)}getEggProgress(e,t=Date.now()){let n=Mt[e.animalId],r=(e.pen===2?this.hasNursery2():this.hasNursery())?.65:1,a=n.hatchSec*r,o=Math.max(0,(t-e.startAt)/1e3),l=Math.min(1,o/a);return{ready:l>=1,pct:l,remSec:Math.max(0,a-o)}}hatchEgg(e){let t=this.camp.incubators.findIndex(a=>a.uid===e);if(t<0)return!1;let n=this.camp.incubators[t];if(!this.getEggProgress(n).ready)return!1;let i=Mt[n.animalId],r=n.pen===2?2:1;return this.camp.incubators.splice(t,1),this.camp.animals.push({uid:`ani_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:n.animalId,pen:r,bornAt:Date.now(),fedCount:0}),this.persist(`\u5B75\u5316 ${i.name}`),this.toast(`\u{1F423} \u7834\u6BBC\u5566\uFF01\u53EF\u611B\u7684 ${i.animalIcon} ${i.name} \u9032\u5165\u7B2C${r===2?"\u4E8C":"\u4E00"}\u7267\u5834\u570D\u6B04\u4E86\uFF01`),!0}getAnimalProgress(e,t=Date.now()){let n=Mt[e.animalId],i=typeof e.fedBoost=="number"?e.fedBoost:e.fedCount>0?.5:0,a=(e.pen===2?this.hasNursery2():this.hasNursery())?.65:1,o=i>0?Math.max(.1,1-i):1,l=n.growSec*a*o,c=Math.max(0,(t-e.bornAt)/1e3),h=Math.min(1,c/l);return{ready:h>=1,pct:h,remSec:Math.max(0,l-c),boost:i,effectiveGrowSec:l}}feedAnimal(e,t=null){let n=this.camp.animals.find(u=>u.uid===e);if(!n||n.fedCount>0||this.getAnimalProgress(n).ready)return!1;let i=null;if(t){let u=t.startsWith("crop_")?t:`crop_${t}`;this.getTotalItemCount(u)>0&&nt[u]?.category==="crop"&&(i=u)}else i=Object.keys(nt).find(u=>u.startsWith("crop_")&&nt[u]?.category==="crop"&&this.getTotalItemCount(u)>0);if(!i)return this.toast("\u{1F331} \u80CC\u5305\u8207\u5132\u7269\u7BB1\u90FD\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01"),!1;let r=Mt[n.animalId],a=Nt[nt[i].cropId],o=a?.feedBoost??.5,l=!!(a&&r?.favCrop===a.id),c=l?Math.min(.9,o*1.5):o,h=Math.round(c*100);return this.consumeItem(i,1),n.fedCount=1,n.fedCropId=a?.id||null,n.fedBoost=c,n.fedFav=l,this.persist(`\u9935\u98DF\u52D5\u7269\uFF1A${a?a.name:nt[i].name}`),this.toast(l?`\u{1F496} \u6700\u611B\u98FC\u6599\uFF01\u9935\u98DF ${a.icon}${a.name} \u6210\u9577\u52A0\u901F ${h}%\uFF01`:`${a?a.icon:"\u{1F955}"} \u9935\u98DF ${nt[i].name}\uFF08\u50F9\u503C ${a?.sellPrice??0} \u5E63\uFF09\u6210\u529F\uFF01\u52D5\u7269\u6210\u9577\u52A0\u901F ${h}%\uFF01`),!0}getByproductProgress(e,t=Date.now()){let n=Mt[e.animalId];if(!n?.byproduct)return null;let i=this.getAnimalProgress(e,t);if(!i.ready)return null;let r=typeof e.lastProdAt=="number"?e.lastProdAt:e.bornAt+i.effectiveGrowSec*1e3,a=Math.max(0,(t-r)/1e3),o=Math.min(1,a/n.byproduct.intervalSec);return{ready:o>=1,pct:o,remSec:Math.max(0,n.byproduct.intervalSec-a),byproduct:n.byproduct}}collectByproduct(e){let t=this.camp.animals.find(i=>i.uid===e);if(!t)return!1;let n=this.getByproductProgress(t);return!n||!n.ready?!1:(t.lastProdAt=Date.now(),this.addItem("bag",n.byproduct.id,1),this.persist(`\u63A1\u6536\u526F\u7522\u7269\uFF1A${n.byproduct.name}`),this.toast(`\u{1F9FA} \u63A1\u6536\u6210\u529F\uFF01\u7372\u5F97 ${n.byproduct.icon} ${n.byproduct.name} x1\uFF01`),!0)}processAnimalToMeat(e){let t=this.camp.animals.findIndex(r=>r.uid===e);if(t<0)return!1;let n=this.camp.animals[t];if(!this.getAnimalProgress(n).ready)return!1;let i=Mt[n.animalId];return this.camp.animals.splice(t,1),this.addItem("bag",i.meatId,1),this.camp.stats.raisedAnimals+=1,this.persist(`\u52D5\u7269\u52A0\u5DE5\uFF1A${i.meatName}`),this.toast(`\u{1F4E6} \u6536\u6210\u5B8C\u6210\uFF01\u7372\u5F97 ${i.meatIcon} ${i.meatName} x1\uFF01`),!0}buyItem(e,t=1){let n=nt[e];if(!n||typeof n.buyPrice!="number")return!1;let i=n.buyPrice*t;return i>0&&this.coins<i?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${i} \u5E63`),!1):(i>0&&this.mutateCoins(-i,`\u8CFC\u8CB7 ${n.name} x${t}`),this.addItem("bag",e,t),this.persist(`\u8CFC\u8CB7 ${n.name}`),this.toast(`\u{1F6D2} \u5DF2\u8CFC\u8CB7 ${n.icon} ${n.name} x${t}`),!0)}sellItem(e,t=1){let n=nt[e],i=this.camp.bag[e]||0;if(!n||!n.sellPrice||i<t)return!1;this.addItem("bag",e,-t);let r=this.getSellPriceWithBuff(n.sellPrice)*t;return this.mutateCoins(r,`\u8CA9\u8CE3 ${n.name} x${t}`),this.toast(`\u{1F4B0} \u8CE3\u51FA ${n.name} x${t}\uFF0C\u7372\u5F97 +${r} \u5E63\uFF01`),!0}sellAllProduce(){let e=0,t=0;return Object.entries({...this.camp.bag}).forEach(([n,i])=>{let r=nt[n];!r||!r.sellPrice||i<=0||(r.category==="crop"||r.category==="meat"||r.category==="dish"||r.category==="byproduct")&&(this.addItem("bag",n,-i),e+=this.getSellPriceWithBuff(r.sellPrice)*i,t+=i)}),t===0?(this.toast("\u{1F9FA} \u80CC\u5305\u6C92\u6709\u53EF\u8CA9\u8CE3\u7684\u4F5C\u7269\u3001\u8089\u54C1\u6216\u6599\u7406\u5594\uFF01"),0):(this.mutateCoins(e,`\u78BC\u982D\u4E00\u9375\u6536\u8CFC\uFF08${t} \u4EF6\uFF09`),this.toast(`\u{1F4B0} \u78BC\u982D\u5546\u5E97\u6536\u8CFC\u4E86 ${t} \u4EF6\u5546\u54C1\uFF0C\u9032\u5E33 +${e} \u5E63\uFF01`),e)}buyUpgrade(e){let t=Kn.find(r=>r.id===e);if(!t||this.hasUpgrade(e))return!1;let i=(t.requires?Array.isArray(t.requires)?t.requires:[t.requires]:[]).filter(r=>!this.hasUpgrade(r));if(i.length>0){let r=i.map(a=>Kn.find(o=>o.id===a)?.name||a).join("\u3001");return this.toast(`\u{1F512} \u9700\u5148\u5B8C\u6210\u524D\u7F6E\u5347\u7D1A\uFF1A${r}`),!1}return this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.camp.upgrades.push(e),e.startsWith("tent_lv")&&!this.camp.lastTentClaimAt&&(this.camp.lastTentClaimAt=Date.now()),this.mutateCoins(-t.price,`\u5347\u7D1A\uFF1A${t.name}`),this.toast(`\u{1F389} \u5347\u7D1A\u5B8C\u6210\uFF1A${t.name}\uFF01`),!0)}moveToChest(e,t=1){return(this.camp.bag[e]||0)<t?!1:this.getTotalChestCount()+t>this.getChestCapacity()?(this.toast(`\u{1F4E6} \u5132\u7269\u7BB1\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${this.getChestCapacity()} \u4EF6\uFF09\uFF0C\u53EF\u5347\u7D1A\u64F4\u5BB9\uFF01`),!1):(this.addItem("bag",e,-t),this.addItem("chest",e,t),this.persist("\u5B58\u5165\u5132\u7269\u7BB1"),!0)}takeFromChest(e,t=1){return(this.camp.chest[e]||0)<t?!1:(this.addItem("chest",e,-t),this.addItem("bag",e,t),this.persist("\u53D6\u51FA\u5132\u7269\u7BB1"),!0)}};var nn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},fn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var Ah=1,Ll=2,Wn=3,ci=0,Xt=1,pi=2;var Il=2;var bi=100;var Po=204,Lo=205;var Ch=0,vu=1,_u=2,oi=0,xu=1,Eu=2,Mu=3,Dl=4,bu=5,wu=6;var Ph=300,cs=301,hs=302,Io=303,Do=304,Pa=306,hi=1e3,Xn=1001,Uo=1002,Jt=1003,ql=1004;var Xa=1005;var en=1006,Su=1007;var Xr=1008;var Ti=1009;var Ul=1012,Lh=1013,si=1014,ri=1015,Fs=1016,Ih=1017,Dh=1018,Ri=1020;var Pn=1023;var Ai=1026,us=1027,Uh=1028,Nh=1029;var Hh=1031,Oh=1033,ja=33776,$a=33777,qa=33778,Ya=33779,Yl=35840,Zl=35841,Jl=35842,Kl=35843,Bh=36196,Ql=37492,ec=37496,tc=37808,nc=37809,ic=37810,sc=37811,rc=37812,ac=37813,oc=37814,lc=37815,cc=37816,hc=37817,uc=37818,dc=37819,pc=37820,mc=37821,Za=36492,fc=36494,gc=36495;var yc=36284,vc=36285,_c=36286;var jr=2300,$r=2301,Ja=2302,xc=2400,Ec=2401,Mc=2402;var kh=3e3,Ci=3001;var Ln="",bt="srgb",jn="srgb-linear",Nl="display-p3",La="display-p3-linear",qr="linear",ut="srgb",Yr="rec709",Zr="p3";var ki=7680;var No=35044;var bc="300 es",Ho=1035,ds=2e3,Jr=2001,Un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,r=n.length;i<r;i++)n[i].call(this,e);e.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wc=1234567,as=Math.PI/180,zs=180/Math.PI;function Dn(){let s=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(zt[255&s]+zt[s>>8&255]+zt[s>>16&255]+zt[s>>24&255]+"-"+zt[255&e]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[63&t|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[255&n]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function Tt(s,e,t){return Math.max(e,Math.min(t,s))}function Oo(s,e){return(s%e+e)%e}function Ns(s,e,t){return(1-t)*s+t*e}function Bo(s){return(s&s-1)==0&&s!==0}function Kr(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function In(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ot(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(4294967295*s);case Uint16Array:return Math.round(65535*s);case Uint8Array:return Math.round(255*s);case Int32Array:return Math.round(2147483647*s);case Int16Array:return Math.round(32767*s);case Int8Array:return Math.round(127*s);default:throw new Error("Invalid component type.")}}var At={DEG2RAD:as,RAD2DEG:zs,generateUUID:Dn,clamp:Tt,euclideanModulo:Oo,mapLinear:function(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)},inverseLerp:function(s,e,t){return s!==e?(t-s)/(e-s):0},lerp:Ns,damp:function(s,e,t,n){return Ns(s,e,1-Math.exp(-t*n))},pingpong:function(s,e=1){return e-Math.abs(Oo(s,2*e)-e)},smoothstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*(3-2*s)},smootherstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*s*(s*(6*s-15)+10)},randInt:function(s,e){return s+Math.floor(Math.random()*(e-s+1))},randFloat:function(s,e){return s+Math.random()*(e-s)},randFloatSpread:function(s){return s*(.5-Math.random())},seededRandom:function(s){s!==void 0&&(wc=s);let e=wc+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(s){return s*as},radToDeg:function(s){return s*zs},isPowerOfTwo:Bo,ceilPowerOfTwo:function(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))},floorPowerOfTwo:Kr,setQuaternionFromProperEuler:function(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),f=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*f,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*f,o*c);break;case"ZYZ":s.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:ot,denormalize:In},fe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class s{constructor(e,t,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],g=i[0],m=i[3],_=i[6],y=i[1],v=i[4],E=i[7],M=i[2],x=i[5],b=i[8];return r[0]=a*g+o*y+l*M,r[3]=a*m+o*v+l*x,r[6]=a*_+o*E+l*b,r[1]=c*g+h*y+u*M,r[4]=c*m+h*v+u*x,r[7]=c*_+h*E+u*b,r[2]=d*g+p*y+f*M,r[5]=d*m+p*v+f*x,r[8]=d*_+p*E+f*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,f=t*u+n*d+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=u*g,e[1]=(i*c-h*n)*g,e[2]=(o*n-i*a)*g,e[3]=d*g,e[4]=(h*t-i*l)*g,e[5]=(i*r-o*t)*g,e[6]=p*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ka.makeScale(e,t)),this}rotate(e){return this.premultiply(Ka.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ka.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ka=new Je;function Gh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Qr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Tu(){let s=Qr("canvas");return s.style.display="block",s}var Sc={};function Hs(s){s in Sc||(Sc[s]=!0,console.warn(s))}var Tc=new Je().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Rc=new Je().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),hr={[jn]:{transfer:qr,primaries:Yr,toReference:s=>s,fromReference:s=>s},[bt]:{transfer:ut,primaries:Yr,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[La]:{transfer:qr,primaries:Zr,toReference:s=>s.applyMatrix3(Rc),fromReference:s=>s.applyMatrix3(Tc)},[Nl]:{transfer:ut,primaries:Zr,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Rc),fromReference:s=>s.applyMatrix3(Tc).convertLinearToSRGB()}},Ru=new Set([jn,La]),lt={enabled:!0,_workingColorSpace:jn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Ru.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=hr[e].toReference;return(0,hr[t].fromReference)(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return hr[s].primaries},getTransfer:function(s){return s===Ln?qr:hr[s].transfer}};function os(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function Qa(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var Gi,ea=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gi===void 0&&(Gi=Qr("canvas")),Gi.width=e.width,Gi.height=e.height;let n=Gi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Gi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=255*os(r[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*os(t[n]/255)):t[n]=os(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Au=0,ta=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=Dn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(eo(i[a].image)):r.push(eo(i[a]))}else r=eo(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function eo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ea.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cu=0,ln=class s extends Un{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=1001,i=1001,r=1006,a=1008,o=1023,l=1009,c=s.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Dn(),this.name="",this.source=new ta(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Hs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ci?bt:Ln),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hi:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case Uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case hi:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case Uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Hs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===bt?Ci:kh}set encoding(e){Hs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ci?bt:Ln}};ln.DEFAULT_IMAGE=null,ln.DEFAULT_MAPPING=Ph,ln.DEFAULT_ANISOTROPY=1;var ht=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],g=l[2],m=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,E=(p+1)/2,M=(_+1)/2,x=(h+d)/4,b=(u+g)/4,T=(f+m)/4;return v>E&&v>M?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=x/n,r=b/n):E>M?E<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(E),n=x/i,r=T/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=b/r,i=T/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-f)*(m-f)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-f)/y,this.y=(u-g)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+_-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ko=class extends Un{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Hs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ci?bt:Ln),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new ln(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ta(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends ko{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},na=class extends ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Go=class extends ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],p=r[a+1],f=r[a+2],g=r[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=g);if(u!==g||l!==d||c!==p||h!==f){let m=1-o,_=l*d+c*p+h*f+u*g,y=_>=0?1:-1,v=1-_*_;if(v>Number.EPSILON){let M=Math.sqrt(v),x=Math.atan2(M,_*y);m=Math.sin(m*x)/M,o=Math.sin(o*x)/M}let E=o*y;if(l=l*m+d*E,c=c*m+p*E,h=h*m+f*E,u=u*m+g*E,m===1-o){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],p=r[a+2],f=r[a+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),p=l(i/2),f=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ac.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ac.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return to.copy(this).projectOnVector(e),this.sub(to)}reflect(e){return this.sub(to.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},to=new C,Ac=new cn,Nn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ur.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(e.matrixWorld),this.union(ur)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ts),dr.subVectors(this.max,Ts),Fi.subVectors(e.a,Ts),zi.subVectors(e.b,Ts),Vi.subVectors(e.c,Ts),Qn.subVectors(zi,Fi),ei.subVectors(Vi,zi),vi.subVectors(Fi,Vi);let t=[0,-Qn.z,Qn.y,0,-ei.z,ei.y,0,-vi.z,vi.y,Qn.z,0,-Qn.x,ei.z,0,-ei.x,vi.z,0,-vi.x,-Qn.y,Qn.x,0,-ei.y,ei.x,0,-vi.y,vi.x,0];return!!no(t,Fi,zi,Vi,dr)&&(t=[1,0,0,0,1,0,0,0,1],!!no(t,Fi,zi,Vi,dr)&&(pr.crossVectors(Qn,ei),t=[pr.x,pr.y,pr.z],no(t,Fi,zi,Vi,dr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(xn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},kn=[new C,new C,new C,new C,new C,new C,new C,new C],xn=new C,ur=new Nn,Fi=new C,zi=new C,Vi=new C,Qn=new C,ei=new C,vi=new C,Ts=new C,dr=new C,pr=new C,_i=new C;function no(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){_i.fromArray(s,r);let o=i.x*Math.abs(_i.x)+i.y*Math.abs(_i.y)+i.z*Math.abs(_i.z),l=e.dot(_i),c=t.dot(_i),h=n.dot(_i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pu=new Nn,Rs=new C,io=new C,Hn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pu.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rs.subVectors(e,this.center);let t=Rs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Rs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rs.copy(e.center).add(io)),this.expandByPoint(Rs.copy(e.center).sub(io))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gn=new C,so=new C,mr=new C,ti=new C,ro=new C,fr=new C,ao=new C,qn=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){so.copy(e).add(t).multiplyScalar(.5),mr.copy(t).sub(e).normalize(),ti.copy(this.origin).sub(so);let r=.5*e.distanceTo(t),a=-this.direction.dot(mr),o=ti.dot(this.direction),l=-ti.dot(mr),c=ti.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(so).addScaledVector(mr,d),p}intersectSphere(e,t){Gn.subVectors(e.center,this.origin);let n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i?null:((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,n,i,r){ro.subVectors(t,e),fr.subVectors(n,e),ao.crossVectors(ro,fr);let a,o=this.direction.dot(ao);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}ti.subVectors(this.origin,e);let l=a*this.direction.dot(fr.crossVectors(ti,fr));if(l<0)return null;let c=a*this.direction.dot(ro.cross(ti));if(c<0||l+c>o)return null;let h=-a*ti.dot(ao);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class s{constructor(e,t,n,i,r,a,o,l,c,h,u,d,p,f,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,p,f,g,m)}set(e,t,n,i,r,a,o,l,c,h,u,d,p,f,g,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=d,_[3]=p,_[7]=f,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Wi.setFromMatrixColumn(e,0).length(),r=1/Wi.setFromMatrixColumn(e,1).length(),a=1/Wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d+g*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d-g*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lu,e,Iu)}lookAt(e,t,n){let i=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),ni.crossVectors(n,rn),ni.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),ni.crossVectors(n,rn)),ni.normalize(),gr.crossVectors(rn,ni),i[0]=ni.x,i[4]=gr.x,i[8]=rn.x,i[1]=ni.y,i[5]=gr.y,i[9]=rn.y,i[2]=ni.z,i[6]=gr.z,i[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],g=n[6],m=n[10],_=n[14],y=n[3],v=n[7],E=n[11],M=n[15],x=i[0],b=i[4],T=i[8],I=i[12],U=i[1],z=i[5],P=i[9],N=i[13],H=i[2],Y=i[6],oe=i[10],q=i[14],B=i[3],k=i[7],F=i[11],Z=i[15];return r[0]=a*x+o*U+l*H+c*B,r[4]=a*b+o*z+l*Y+c*k,r[8]=a*T+o*P+l*oe+c*F,r[12]=a*I+o*N+l*q+c*Z,r[1]=h*x+u*U+d*H+p*B,r[5]=h*b+u*z+d*Y+p*k,r[9]=h*T+u*P+d*oe+p*F,r[13]=h*I+u*N+d*q+p*Z,r[2]=f*x+g*U+m*H+_*B,r[6]=f*b+g*z+m*Y+_*k,r[10]=f*T+g*P+m*oe+_*F,r[14]=f*I+g*N+m*q+_*Z,r[3]=y*x+v*U+E*H+M*B,r[7]=y*b+v*z+E*Y+M*k,r[11]=y*T+v*P+E*oe+M*F,r[15]=y*I+v*N+E*q+M*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+r*a*d-i*a*p+i*c*h-r*l*h)+e[11]*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+e[15]*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],g=e[13],m=e[14],_=e[15],y=u*m*c-g*d*c+g*l*p-o*m*p-u*l*_+o*d*_,v=f*d*c-h*m*c-f*l*p+a*m*p+h*l*_-a*d*_,E=h*g*c-f*u*c+f*o*p-a*g*p-h*o*_+a*u*_,M=f*u*l-h*g*l-f*o*d+a*g*d+h*o*m-a*u*m,x=t*y+n*v+i*E+r*M;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/x;return e[0]=y*b,e[1]=(g*d*r-u*m*r-g*i*p+n*m*p+u*i*_-n*d*_)*b,e[2]=(o*m*r-g*l*r+g*i*c-n*m*c-o*i*_+n*l*_)*b,e[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*p-n*l*p)*b,e[4]=v*b,e[5]=(h*m*r-f*d*r+f*i*p-t*m*p-h*i*_+t*d*_)*b,e[6]=(f*l*r-a*m*r-f*i*c+t*m*c+a*i*_-t*l*_)*b,e[7]=(a*d*r-h*l*r+h*i*c-t*d*c-a*i*p+t*l*p)*b,e[8]=E*b,e[9]=(f*u*r-h*g*r-f*n*p+t*g*p+h*n*_-t*u*_)*b,e[10]=(a*g*r-f*o*r+f*n*c-t*g*c-a*n*_+t*o*_)*b,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*b,e[12]=M*b,e[13]=(h*g*i-f*u*i+f*n*d-t*g*d-h*n*m+t*u*m)*b,e[14]=(f*o*i-a*g*i-f*n*l+t*g*l+a*n*m-t*o*m)*b,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*b,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,f=r*u,g=a*h,m=a*u,_=o*u,y=l*c,v=l*h,E=l*u,M=n.x,x=n.y,b=n.z;return i[0]=(1-(g+_))*M,i[1]=(p+E)*M,i[2]=(f-v)*M,i[3]=0,i[4]=(p-E)*x,i[5]=(1-(d+_))*x,i[6]=(m+y)*x,i[7]=0,i[8]=(f+v)*b,i[9]=(m-y)*b,i[10]=(1-(d+g))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Wi.set(i[0],i[1],i[2]).length(),a=Wi.set(i[4],i[5],i[6]).length(),o=Wi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],En.copy(this);let l=1/r,c=1/a,h=1/o;return En.elements[0]*=l,En.elements[1]*=l,En.elements[2]*=l,En.elements[4]*=c,En.elements[5]*=c,En.elements[6]*=c,En.elements[8]*=h,En.elements[9]*=h,En.elements[10]*=h,t.setFromRotationMatrix(En),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=2e3){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,f;if(o===ds)p=-(a+r)/(a-r),f=-2*a*r/(a-r);else{if(o!==Jr)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-r),f=-a*r/(a-r)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*c,p=(n+i)*h,f,g;if(o===ds)f=(a+r)*u,g=-2*u;else{if(o!==Jr)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=r*u,g=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wi=new C,En=new Ye,Lu=new C(0,0,0),Iu=new C(1,1,1),ni=new C,gr=new C,rn=new C,Cc=new Ye,Pc=new cn,ia=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ia.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Du=0,Lc=new C,Xi=new cn,Fn=new Ye,yr=new C,As=new C,Uu=new C,Nu=new cn,Ic=new C(1,0,0),Dc=new C(0,1,0),Uc=new C(0,0,1),Hu={type:"added"},Ou={type:"removed"},Ot=class s extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new ia,n=new cn,i=new C(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Je}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.premultiply(Xi),this}rotateX(e){return this.rotateOnAxis(Ic,e)}rotateY(e){return this.rotateOnAxis(Dc,e)}rotateZ(e){return this.rotateOnAxis(Uc,e)}translateOnAxis(e,t){return Lc.copy(e).applyQuaternion(this.quaternion),this.position.add(Lc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ic,e)}translateY(e){return this.translateOnAxis(Dc,e)}translateZ(e){return this.translateOnAxis(Uc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yr.copy(e):yr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(As,yr,this.up):Fn.lookAt(yr,As,this.up),this.quaternion.setFromRotationMatrix(Fn),i&&(Fn.extractRotation(i.matrixWorld),Xi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Xi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Hu)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ou)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,e,Uu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,Nu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];r.matrixWorldAutoUpdate!==!0&&e!==!0||r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Ot.DEFAULT_UP=new C(0,1,0),Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new C,zn=new C,oo=new C,Vn=new C,ji=new C,$i=new C,Nc=new C,lo=new C,co=new C,ho=new C,vr=!1,ai=class s{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Mn.subVectors(e,t),i.cross(Mn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Mn.subVectors(i,t),zn.subVectors(n,t),oo.subVectors(e,t);let a=Mn.dot(Mn),o=Mn.dot(zn),l=Mn.dot(oo),c=zn.dot(zn),h=zn.dot(oo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return r.set(1-p-f,f,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Vn)!==null&&Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getUV(e,t,n,i,r,a,o,l){return vr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),vr=!0),this.getInterpolation(e,t,n,i,r,a,o,l)}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static isFrontFacing(e,t,n,i){return Mn.subVectors(n,t),zn.subVectors(e,t),Mn.cross(zn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),.5*Mn.cross(zn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return vr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),vr=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;ji.subVectors(i,n),$i.subVectors(r,n),lo.subVectors(e,n);let l=ji.dot(lo),c=$i.dot(lo);if(l<=0&&c<=0)return t.copy(n);co.subVectors(e,i);let h=ji.dot(co),u=$i.dot(co);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ji,a);ho.subVectors(e,r);let p=ji.dot(ho),f=$i.dot(ho);if(f>=0&&p<=f)return t.copy(r);let g=p*c-l*f;if(g<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector($i,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Nc.subVectors(r,i),o=(u-h)/(u-h+(p-f)),t.copy(i).addScaledVector(Nc,o);let _=1/(m+g+d);return a=g*_,o=d*_,t.copy(n).addScaledVector(ji,a).addScaledVector($i,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},_r={h:0,s:0,l:0};function uo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+6*(e-s)*t:t<.5?e:t<2/3?s+6*(e-s)*(2/3-t):s}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=lt.workingColorSpace){if(e=Oo(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=uo(a,r,e+1/3),this.g=uo(a,r,e),this.b=uo(a,r,e-1/3)}return lt.toWorkingColorSpace(this,i),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=Fh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}copyLinearToSRGB(e){return this.r=Qa(e.r),this.g=Qa(e.g),this.b=Qa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return lt.fromWorkingColorSpace(Vt.copy(this),e),65536*Math.round(Tt(255*Vt.r,0,255))+256*Math.round(Tt(255*Vt.g,0,255))+Math.round(Tt(255*Vt.b,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(Vt.copy(this),t);let n=Vt.r,i=Vt.g,r=Vt.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=bt){lt.fromWorkingColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,i=Vt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(_r);let n=Ns(ii.h,_r.h,t),i=Ns(ii.s,_r.s,t),r=Ns(ii.l,_r.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new Ce;Ce.NAMES=Fh;var Bu=0,wn=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=1,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Po,this.blendDst=Lo,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Po&&(n.blendSrc=this.blendSrc),this.blendDst!==Lo&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},jt=class extends wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nm=ku();function ku(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}var St=new C,xr=new fe,Rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=No,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xr.fromBufferAttribute(this,t),xr.applyMatrix3(e),this.setXY(t,xr.x,xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=In(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=In(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=In(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=In(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array),r=ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==No&&(e.usage=this.usage),e}};var sa=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ra=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Oe=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Gu=0,pn=new Ye,po=new Ot,qi=new C,an=new Nn,Cs=new Nn,Ht=new C,at=class s extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gh(e)?ra:sa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,n){return pn.makeTranslation(e,t,n),this.applyMatrix4(pn),this}scale(e,t,n){return pn.makeScale(e,t,n),this.applyMatrix4(pn),this}lookAt(e){return po.lookAt(e),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Oe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new C,1/0);if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(an.min,Cs.min),an.expandByPoint(Ht),Ht.addVectors(an.max,Cs.max),an.expandByPoint(Ht)):(an.expandByPoint(Cs.min),an.expandByPoint(Cs.max))}an.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Ht.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ht));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ht.fromBufferAttribute(o,c),l&&(qi.fromBufferAttribute(e,c),Ht.add(qi)),i=Math.max(i,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,r=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let U=0;U<o;U++)c[U]=new C,h[U]=new C;let u=new C,d=new C,p=new C,f=new fe,g=new fe,m=new fe,_=new C,y=new C;function v(U,z,P){u.fromArray(i,3*U),d.fromArray(i,3*z),p.fromArray(i,3*P),f.fromArray(a,2*U),g.fromArray(a,2*z),m.fromArray(a,2*P),d.sub(u),p.sub(u),g.sub(f),m.sub(f);let N=1/(g.x*m.y-m.x*g.y);isFinite(N)&&(_.copy(d).multiplyScalar(m.y).addScaledVector(p,-g.y).multiplyScalar(N),y.copy(p).multiplyScalar(g.x).addScaledVector(d,-m.x).multiplyScalar(N),c[U].add(_),c[z].add(_),c[P].add(_),h[U].add(y),h[z].add(y),h[P].add(y))}let E=this.groups;E.length===0&&(E=[{start:0,count:n.length}]);for(let U=0,z=E.length;U<z;++U){let P=E[U],N=P.start;for(let H=N,Y=N+P.count;H<Y;H+=3)v(n[H+0],n[H+1],n[H+2])}let M=new C,x=new C,b=new C,T=new C;function I(U){b.fromArray(r,3*U),T.copy(b);let z=c[U];M.copy(z),M.sub(b.multiplyScalar(b.dot(z))).normalize(),x.crossVectors(T,z);let P=x.dot(h[U])<0?-1:1;l[4*U]=M.x,l[4*U+1]=M.y,l[4*U+2]=M.z,l[4*U+3]=P}for(let U=0,z=E.length;U<z;++U){let P=E[U],N=P.start;for(let H=N,Y=N+P.count;H<Y;H+=3)I(n[H+0]),I(n[H+1]),I(n[H+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,f),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let g=0,m=l.length;g<m;g++){p=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*h;for(let _=0;_<h;_++)d[f++]=c[p++]}return new Rt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hc=new Ye,xi=new qn,Er=new Hn,Oc=new C,Yi=new C,Zi=new C,Ji=new C,mo=new C,Mr=new C,br=new fe,wr=new fe,Sr=new fe,Bc=new C,kc=new C,Gc=new C,Tr=new C,Rr=new C,A=class extends Ot{constructor(e=new at,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Mr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(mo.fromBufferAttribute(u,e),a?Mr.addScaledVector(mo,h):Mr.addScaledVector(mo.sub(t),h))}t.add(Mr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(r),xi.copy(e.ray).recast(e.near),Er.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Er,Oc)===null||xi.origin.distanceToSquared(Oc)>(e.far-e.near)**2))return;Hc.copy(r).invert(),xi.copy(e.ray).applyMatrix4(Hc),n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,xi)}}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],_=a[m.materialIndex];for(let y=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));y<v;y+=3)i=Ar(this,_,e,n,c,h,u,o.getX(y),o.getX(y+1),o.getX(y+2)),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);f<g;f+=3)i=Ar(this,a,e,n,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],_=a[m.materialIndex];for(let y=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));y<v;y+=3)i=Ar(this,_,e,n,c,h,u,y,y+1,y+2),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);f<g;f+=3)i=Ar(this,a,e,n,c,h,u,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function Ar(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Yi),s.getVertexPosition(l,Zi),s.getVertexPosition(c,Ji);let h=(function(u,d,p,f,g,m,_,y){let v;if(v=d.side===Xt?f.intersectTriangle(_,m,g,!0,y):f.intersectTriangle(g,m,_,d.side===ci,y),v===null)return null;Rr.copy(y),Rr.applyMatrix4(u.matrixWorld);let E=p.ray.origin.distanceTo(Rr);return E<p.near||E>p.far?null:{distance:E,point:Rr.clone(),object:u}})(s,e,t,n,Yi,Zi,Ji,Tr);if(h){i&&(br.fromBufferAttribute(i,o),wr.fromBufferAttribute(i,l),Sr.fromBufferAttribute(i,c),h.uv=ai.getInterpolation(Tr,Yi,Zi,Ji,br,wr,Sr,new fe)),r&&(br.fromBufferAttribute(r,o),wr.fromBufferAttribute(r,l),Sr.fromBufferAttribute(r,c),h.uv1=ai.getInterpolation(Tr,Yi,Zi,Ji,br,wr,Sr,new fe),h.uv2=h.uv1),a&&(Bc.fromBufferAttribute(a,o),kc.fromBufferAttribute(a,l),Gc.fromBufferAttribute(a,c),h.normal=ai.getInterpolation(Tr,Yi,Zi,Ji,Bc,kc,Gc,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new C,materialIndex:0};ai.getNormal(Yi,Zi,Ji,u.normal),h.face=u}return h}var ae=class s extends at{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function f(g,m,_,y,v,E,M,x,b,T,I){let U=E/b,z=M/T,P=E/2,N=M/2,H=x/2,Y=b+1,oe=T+1,q=0,B=0,k=new C;for(let F=0;F<oe;F++){let Z=F*z-N;for(let ve=0;ve<Y;ve++){let w=ve*U-P;k[g]=w*y,k[m]=Z*v,k[_]=H,c.push(k.x,k.y,k.z),k[g]=0,k[m]=0,k[_]=x>0?1:-1,h.push(k.x,k.y,k.z),u.push(ve/b),u.push(1-F/T),q+=1}}for(let F=0;F<T;F++)for(let Z=0;Z<b;Z++){let ve=d+Z+Y*F,w=d+Z+Y*(F+1),R=d+(Z+1)+Y*(F+1),X=d+(Z+1)+Y*F;l.push(ve,w,X),l.push(w,R,X),B+=6}o.addGroup(p,B,I),p+=B,d+=q}f("z","y","x",-1,-1,n,t,e,a,r,0),f("z","y","x",1,-1,n,t,-e,a,r,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,r,4),f("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ps(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Zt(s){let e={};for(let t=0;t<s.length;t++){let n=ps(s[t]);for(let i in n)e[i]=n[i]}return e}function zh(s){return s.getRenderTarget()===null?s.outputColorSpace:lt.workingColorSpace}var Fu={clone:ps,merge:Zt},Yn=class extends wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ws=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=ds}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wt=class extends Ws{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*zs*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*as*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*zs*Math.atan(Math.tan(.5*as*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*as*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ki=-90,Fo=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Wt(Ki,1,e,t);i.layers=this.layers,this.add(i);let r=new Wt(Ki,1,e,t);r.layers=this.layers,this.add(r);let a=new Wt(Ki,1,e,t);a.layers=this.layers,this.add(a);let o=new Wt(Ki,1,e,t);o.layers=this.layers,this.add(o);let l=new Wt(Ki,1,e,t);l.layers=this.layers,this.add(l);let c=new Wt(Ki,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ds)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Jr)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},aa=class extends ln{constructor(e,t,n,i,r,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:cs,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zo=class extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Hs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ci?bt:Ln),this.texture=new aa(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:en}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ae(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:0});r.uniforms.tEquirect.value=t;let a=new A(i,r),o=t.minFilter;return t.minFilter===Xr&&(t.minFilter=en),new Fo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},fo=new C,zu=new C,Vu=new Je,on=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=fo.subVectors(n,t).cross(zu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(fo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vu.getNormalMatrix(e),i=this.coplanarPoint(fo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ei=new Hn,Cr=new C,ms=class{constructor(e=new on,t=new on,n=new on,i=new on,r=new on,a=new on){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],f=i[9],g=i[10],m=i[11],_=i[12],y=i[13],v=i[14],E=i[15];if(n[0].setComponents(l-r,d-c,m-p,E-_).normalize(),n[1].setComponents(l+r,d+c,m+p,E+_).normalize(),n[2].setComponents(l+a,d+h,m+f,E+y).normalize(),n[3].setComponents(l-a,d-h,m-f,E-y).normalize(),n[4].setComponents(l-o,d-u,m-g,E-v).normalize(),t===ds)n[5].setComponents(l+o,d+u,m+g,E+v).normalize();else{if(t!==Jr)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,g,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){return Ei.center.set(0,0,0),Ei.radius=.7071067811865476,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Cr.x=i.normal.x>0?e.max.x:e.min.x,Cr.y=i.normal.y>0?e.max.y:e.min.y,Cr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vh(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Wu(s,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let r=n.get(i);r&&(s.deleteBuffer(r.buffer),n.delete(i))},update:function(i,r){if(i.isGLBufferAttribute){let o=n.get(i);return void((!o||o.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let a=n.get(i);if(a===void 0)n.set(i,(function(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer(),p;if(s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=s.HALF_FLOAT}else p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);p=s.UNSIGNED_BYTE}return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}})(i,r));else if(a.version<i.version){if(a.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,u=l._updateRange,d=l.updateRanges;if(s.bindBuffer(c,o),u.count===-1&&d.length===0&&s.bufferSubData(c,0,h),d.length!==0){for(let p=0,f=d.length;p<f;p++){let g=d[p];t?s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count):s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h.subarray(g.start,g.start+g.count))}l.clearUpdateRanges()}u.count!==-1&&(t?s.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count):s.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h.subarray(u.offset,u.offset+u.count)),u.count=-1),l.onUploadCallback()})(a.buffer,i,r),a.version=i.version}}}}var tn=class s extends at{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],g=[],m=[];for(let _=0;_<h;_++){let y=_*d-a;for(let v=0;v<c;v++){let E=v*u-r;f.push(E,-y,0),g.push(0,0,1),m.push(v/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<o;y++){let v=y+c*_,E=y+c*(_+1),M=y+1+c*(_+1),x=y+1+c*_;p.push(v,E,x),p.push(E,M,x)}this.setIndex(p),this.setAttribute("position",new Oe(f,3)),this.setAttribute("normal",new Oe(g,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},je={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Me={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Cn={basic:{uniforms:Zt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Zt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ce(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Zt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Zt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Zt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ce(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Zt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Zt([Me.points,Me.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Zt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Zt([Me.common,Me.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Zt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Zt([Me.sprite,Me.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Zt([Me.common,Me.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Zt([Me.lights,Me.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Cn.physical={uniforms:Zt([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Pr={r:0,b:0,g:0};function Xu(s,e,t,n,i,r,a){let o=new Ce(0),l,c,h=r===!0?0:1,u=null,d=0,p=null;function f(g,m){g.getRGB(Pr,zh(s)),n.buffers.color.setClear(Pr.r,Pr.g,Pr.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(g,m=1){o.set(g),h=m,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(g){h=g,f(o,h)},render:function(g,m){let _=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?t:e).get(y)),y===null?f(o,h):y&&y.isColor&&(f(y,1),_=!0);let v=s.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Pa)?(c===void 0&&(c=new A(new ae(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:ps(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=lt.getTransfer(y.colorSpace)!==ut,u===y&&d===y.version&&p===s.toneMapping||(c.material.needsUpdate=!0,u=y,d=y.version,p=s.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new A(new tn(2,2),new Yn({name:"BackgroundMaterial",uniforms:ps(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=lt.getTransfer(y.colorSpace)!==ut,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&d===y.version&&p===s.toneMapping||(l.material.needsUpdate=!0,u=y,d=y.version,p=s.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}}}function ju(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=p(null),c=l,h=!1;function u(M){return n.isWebGL2?s.bindVertexArray(M):r.bindVertexArrayOES(M)}function d(M){return n.isWebGL2?s.deleteVertexArray(M):r.deleteVertexArrayOES(M)}function p(M){let x=[],b=[],T=[];for(let I=0;I<i;I++)x[I]=0,b[I]=0,T[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:b,attributeDivisors:T,object:M,attributes:{},index:null}}function f(){let M=c.newAttributes;for(let x=0,b=M.length;x<b;x++)M[x]=0}function g(M){m(M,0)}function m(M,x){let b=c.newAttributes,T=c.enabledAttributes,I=c.attributeDivisors;b[M]=1,T[M]===0&&(s.enableVertexAttribArray(M),T[M]=1),I[M]!==x&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](M,x),I[M]=x)}function _(){let M=c.newAttributes,x=c.enabledAttributes;for(let b=0,T=x.length;b<T;b++)x[b]!==M[b]&&(s.disableVertexAttribArray(b),x[b]=0)}function y(M,x,b,T,I,U,z){z===!0?s.vertexAttribIPointer(M,x,b,I,U):s.vertexAttribPointer(M,x,b,T,I,U)}function v(){E(),h=!0,c!==l&&(c=l,u(c.object))}function E(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(M,x,b,T,I){let U=!1;if(a){let z=(function(P,N,H){let Y=H.wireframe===!0,oe=o[P.id];oe===void 0&&(oe={},o[P.id]=oe);let q=oe[N.id];q===void 0&&(q={},oe[N.id]=q);let B=q[Y];return B===void 0&&(B=p(n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()),q[Y]=B),B})(T,b,x);c!==z&&(c=z,u(c.object)),U=(function(P,N,H,Y){let oe=c.attributes,q=N.attributes,B=0,k=H.getAttributes();for(let F in k)if(k[F].location>=0){let Z=oe[F],ve=q[F];if(ve===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(ve=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(ve=P.instanceColor)),Z===void 0||Z.attribute!==ve||ve&&Z.data!==ve.data)return!0;B++}return c.attributesNum!==B||c.index!==Y})(M,T,b,I),U&&(function(P,N,H,Y){let oe={},q=N.attributes,B=0,k=H.getAttributes();for(let F in k)if(k[F].location>=0){let Z=q[F];Z===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor));let ve={};ve.attribute=Z,Z&&Z.data&&(ve.data=Z.data),oe[F]=ve,B++}c.attributes=oe,c.attributesNum=B,c.index=Y})(M,T,b,I)}else{let z=x.wireframe===!0;c.geometry===T.id&&c.program===b.id&&c.wireframe===z||(c.geometry=T.id,c.program=b.id,c.wireframe=z,U=!0)}I!==null&&t.update(I,s.ELEMENT_ARRAY_BUFFER),(U||h)&&(h=!1,(function(z,P,N,H){if(n.isWebGL2===!1&&(z.isInstancedMesh||H.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let Y=H.attributes,oe=N.getAttributes(),q=P.defaultAttributeValues;for(let B in oe){let k=oe[B];if(k.location>=0){let F=Y[B];if(F===void 0&&(B==="instanceMatrix"&&z.instanceMatrix&&(F=z.instanceMatrix),B==="instanceColor"&&z.instanceColor&&(F=z.instanceColor)),F!==void 0){let Z=F.normalized,ve=F.itemSize,w=t.get(F);if(w===void 0)continue;let R=w.buffer,X=w.type,ne=w.bytesPerElement,O=n.isWebGL2===!0&&(X===s.INT||X===s.UNSIGNED_INT||F.gpuType===Lh);if(F.isInterleavedBufferAttribute){let se=F.data,W=se.stride,j=F.offset;if(se.isInstancedInterleavedBuffer){for(let K=0;K<k.locationSize;K++)m(k.location+K,se.meshPerAttribute);z.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let K=0;K<k.locationSize;K++)g(k.location+K);s.bindBuffer(s.ARRAY_BUFFER,R);for(let K=0;K<k.locationSize;K++)y(k.location+K,ve/k.locationSize,X,Z,W*ne,(j+ve/k.locationSize*K)*ne,O)}else{if(F.isInstancedBufferAttribute){for(let se=0;se<k.locationSize;se++)m(k.location+se,F.meshPerAttribute);z.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let se=0;se<k.locationSize;se++)g(k.location+se);s.bindBuffer(s.ARRAY_BUFFER,R);for(let se=0;se<k.locationSize;se++)y(k.location+se,ve/k.locationSize,X,Z,ve*ne,ve/k.locationSize*se*ne,O)}}else if(q!==void 0){let Z=q[B];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(k.location,Z);break;case 3:s.vertexAttrib3fv(k.location,Z);break;case 4:s.vertexAttrib4fv(k.location,Z);break;default:s.vertexAttrib1fv(k.location,Z)}}}}_()})(M,x,b,T),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))},reset:v,resetDefaultState:E,dispose:function(){v();for(let M in o){let x=o[M];for(let b in x){let T=x[b];for(let I in T)d(T[I].object),delete T[I];delete x[b]}delete o[M]}},releaseStatesOfGeometry:function(M){if(o[M.id]===void 0)return;let x=o[M.id];for(let b in x){let T=x[b];for(let I in T)d(T[I].object),delete T[I];delete x[b]}delete o[M.id]},releaseStatesOfProgram:function(M){for(let x in o){let b=o[x];if(b[M.id]===void 0)continue;let T=b[M.id];for(let I in T)d(T[I].object),delete T[I];delete b[M.id]}},initAttributes:f,enableAttribute:g,disableUnusedAttributes:_}}function $u(s,e,t,n){let i=n.isWebGL2,r;this.setMode=function(a){r=a},this.render=function(a,o){s.drawArrays(r,a,o),t.update(o,r,1)},this.renderInstances=function(a,o,l){if(l===0)return;let c,h;if(i)c=s,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](r,a,o,l),t.update(o,r,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(a[h],o[h]);else{c.multiDrawArraysWEBGL(r,a,0,o,0,l);let h=0;for(let u=0;u<l;u++)h+=o[u];t.update(h,r,1)}}}function qu(s,e,t){let n;function i(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let r=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=i(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=r||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),g=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),m=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=u>0,v=r||e.has("OES_texture_float");return{isWebGL2:r,drawBuffers:l,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:y,floatFragmentTextures:v,floatVertexTextures:y&&v,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}function Yu(s){let e=this,t=null,n=0,i=!1,r=!1,a=new on,o=new Je,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=l.value,p!==!0||g===null){let m=d+4*f,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,v=d;y!==f;++y,v+=4)a.copy(h[y]).applyMatrix4(_,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=s.get(h);if(!i||p===null||p.length===0||r&&!g)r?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let _=r?0:n,y=4*_,v=m.clippingState||null;l.value=v,v=c(p,u,y,d);for(let E=0;E!==y;++E)v[E]=t[E];m.clippingState=v,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=_}}}function Zu(s){let e=new WeakMap;function t(i,r){return r===Io?i.mapping=cs:r===Do&&(i.mapping=hs),i}function n(i){let r=i.target;r.removeEventListener("dispose",n);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(i){if(i&&i.isTexture){let r=i.mapping;if(r===Io||r===Do){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new zo(a.height/2);return o.fromEquirectangularTexture(s,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var oa=class extends Ws{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fc=[.125,.215,.35,.446,.526,.582],Ps=20,go=new oa,zc=new Ce,yo=null,vo=0,_o=0,Mi=(1+Math.sqrt(5))/2,Qi=1/Mi,Vc=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,Mi,Qi),new C(0,Mi,-Qi),new C(Qi,0,Mi),new C(-Qi,0,Mi),new C(Mi,Qi,0),new C(-Mi,Qi,0)],la=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){yo=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),_o=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yo,vo,_o),e.scissorTest=!1,Lr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cs||e.mapping===hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yo=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),_o=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:Fs,format:Pn,colorSpace:jn,depthBuffer:!1},i=Wc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+Fc.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>a-4?f=Fc[d-a+4-1]:d===0&&(f=0),c.push(f);let g=1/(p-2),m=-g,_=1+g,y=[m,m,_,m,_,_,m,m,_,_,m,_],v=6,E=6,M=3,x=2,b=1,T=new Float32Array(M*E*v),I=new Float32Array(x*E*v),U=new Float32Array(b*E*v);for(let P=0;P<v;P++){let N=P%3*2/3-1,H=P>2?0:-1,Y=[N,H,0,N+2/3,H,0,N+2/3,H+1,0,N,H,0,N+2/3,H+1,0,N,H+1,0];T.set(Y,M*E*P),I.set(y,x*E*P);let oe=[P,P,P,P,P,P];U.set(oe,b*E*P)}let z=new at;z.setAttribute("position",new Rt(T,M)),z.setAttribute("uv",new Rt(I,x)),z.setAttribute("faceIndex",new Rt(U,b)),o.push(z),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(r)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Ps),h=new C(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(r,e,t)}return i}_compileMaterial(e){let t=new A(this._lodPlanes[0],e);this._renderer.compile(t,go)}_sceneToCubeUV(e,t,n,i){let r=new Wt(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(zc),l.toneMapping=oi,l.autoClear=!1;let u=new jt({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),d=new A(new ae,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(zc),p=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(r.up.set(0,a[g],0),r.lookAt(o[g],0,0)):m===1?(r.up.set(0,0,a[g]),r.lookAt(0,o[g],0)):(r.up.set(0,a[g],0),r.lookAt(0,0,o[g]));let _=this._cubeSize;Lr(i,m*_,g>2?_:0,_,_),l.setRenderTarget(i),p&&l.render(d,r),l.render(e,r)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===cs||e.mapping===hs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=jc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xc());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new A(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let o=this._cubeSize;Lr(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,go)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Vc[(i-1)%Vc.length];this._blur(e,i-1,i,r,a)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new A(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,f=r/p,g=isFinite(r)?1+Math.floor(3*f):Ps;g>Ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],_=0;for(let E=0;E<Ps;++E){let M=E/f,x=Math.exp(-M*M/2);m.push(x),E===0?_+=x:E<g&&(_+=2*x)}for(let E=0;E<m.length;E++)m[E]=m[E]/_;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-n;let v=this._sizeLods[i];Lr(t,3*v*(i>y-4?i-y+4:0),4*(this._cubeSize-v),3*v,2*v),l.setRenderTarget(t),l.render(h,go)}};function Wc(s,e,t){let n=new $n(s,e,t);return n.texture.mapping=Pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Xc(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function jc(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Hl(){return`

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
	`}function Ju(s){let e=new WeakMap,t=null;function n(i){let r=i.target;r.removeEventListener("dispose",n);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(i){if(i&&i.isTexture){let r=i.mapping,a=r===Io||r===Do,o=r===cs||r===hs;if(a||o){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let l=e.get(i);return t===null&&(t=new la(s)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),e.set(i,l),l.texture}if(e.has(i))return e.get(i).texture;{let l=i.image;if(a&&l&&l.height>0||o&&l&&(function(c){let h=0,u=6;for(let d=0;d<u;d++)c[d]!==void 0&&h++;return h===u})(l)){t===null&&(t=new la(s));let c=a?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,c),i.addEventListener("dispose",n),c.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Ku(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Qu(s,e,t,n){let i={},r=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete i[c.id];let h=r.get(c);h&&(e.remove(h),r.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let m=0,_=g.length;m<_;m+=3){let y=g[m+0],v=g[m+1],E=g[m+2];c.push(y,v,v,E,E,y)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let m=0,_=g.length/3-1;m<_;m+=3){let y=m+0,v=m+1,E=m+2;c.push(y,v,v,E,E,y)}}}let p=new(Gh(c)?ra:sa)(c,1);p.version=d;let f=r.get(l);f&&e.remove(f),r.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],s.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],s.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=r.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return r.get(l)}}}function ed(s,e,t,n){let i=n.isWebGL2,r,a,o;this.setMode=function(l){r=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,c){s.drawElements(r,c,a,l*o),t.update(c,r,1)},this.renderInstances=function(l,c,h){if(h===0)return;let u,d;if(i)u=s,d="drawElementsInstanced";else if(u=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",u===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");u[d](r,c,a,l*o,h),t.update(c,r,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<h;d++)this.render(l[d]/o,c[d]);else{u.multiDrawElementsWEBGL(r,c,0,a,l,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,r,1)}}}function td(s){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case s.TRIANGLES:e.triangles+=i*(t/3);break;case s.LINES:e.lines+=i*(t/2);break;case s.LINE_STRIP:e.lines+=i*(t-1);break;case s.LINE_LOOP:e.lines+=i*t;break;case s.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function nd(s,e){return s[0]-e[0]}function id(s,e){return Math.abs(e[1])-Math.abs(s[1])}function sd(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,a=new ht,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let u=l.morphTargetInfluences;if(e.isWebGL2===!0){let d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=d!==void 0?d.length:0,f=r.get(c);if(f===void 0||f.count!==p){let N=function(){z.dispose(),r.delete(c),c.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();let _=c.morphAttributes.position!==void 0,y=c.morphAttributes.normal!==void 0,v=c.morphAttributes.color!==void 0,E=c.morphAttributes.position||[],M=c.morphAttributes.normal||[],x=c.morphAttributes.color||[],b=0;_===!0&&(b=1),y===!0&&(b=2),v===!0&&(b=3);let T=c.attributes.position.count*b,I=1;T>e.maxTextureSize&&(I=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let U=new Float32Array(T*I*4*p),z=new na(U,T,I,p);z.type=ri,z.needsUpdate=!0;let P=4*b;for(let H=0;H<p;H++){let Y=E[H],oe=M[H],q=x[H],B=T*I*4*H;for(let k=0;k<Y.count;k++){let F=k*P;_===!0&&(a.fromBufferAttribute(Y,k),U[B+F+0]=a.x,U[B+F+1]=a.y,U[B+F+2]=a.z,U[B+F+3]=0),y===!0&&(a.fromBufferAttribute(oe,k),U[B+F+4]=a.x,U[B+F+5]=a.y,U[B+F+6]=a.z,U[B+F+7]=0),v===!0&&(a.fromBufferAttribute(q,k),U[B+F+8]=a.x,U[B+F+9]=a.y,U[B+F+10]=a.z,U[B+F+11]=q.itemSize===4?a.w:1)}}f={count:p,texture:z,size:new fe(T,I)},r.set(c,f),c.addEventListener("dispose",N)}let g=0;for(let _=0;_<u.length;_++)g+=u[_];let m=c.morphTargetsRelative?1:1-g;h.getUniforms().setValue(s,"morphTargetBaseInfluence",m),h.getUniforms().setValue(s,"morphTargetInfluences",u),h.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}else{let d=u===void 0?0:u.length,p=n[c.id];if(p===void 0||p.length!==d){p=[];for(let y=0;y<d;y++)p[y]=[y,0];n[c.id]=p}for(let y=0;y<d;y++){let v=p[y];v[0]=y,v[1]=u[y]}p.sort(id);for(let y=0;y<8;y++)y<d&&p[y][1]?(o[y][0]=p[y][0],o[y][1]=p[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(nd);let f=c.morphAttributes.position,g=c.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let v=o[y],E=v[0],M=v[1];E!==Number.MAX_SAFE_INTEGER&&M?(f&&c.getAttribute("morphTarget"+y)!==f[E]&&c.setAttribute("morphTarget"+y,f[E]),g&&c.getAttribute("morphNormal"+y)!==g[E]&&c.setAttribute("morphNormal"+y,g[E]),i[y]=M,m+=M):(f&&c.hasAttribute("morphTarget"+y)===!0&&c.deleteAttribute("morphTarget"+y),g&&c.hasAttribute("morphNormal"+y)===!0&&c.deleteAttribute("morphNormal"+y),i[y]=0)}let _=c.morphTargetsRelative?1:1-m;h.getUniforms().setValue(s,"morphTargetBaseInfluence",_),h.getUniforms().setValue(s,"morphTargetInfluences",i)}}}}function rd(s,e,t,n){let i=new WeakMap;function r(a){let o=a.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",r)===!1&&a.addEventListener("dispose",r),i.get(a)!==o&&(t.update(a.instanceMatrix,s.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,s.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var ca=class extends ln{constructor(e,t,n,i,r,a,o,l,c,h){if((h=h!==void 0?h:Ai)!==Ai&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ai&&(n=si),n===void 0&&h===us&&(n=Ri),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Jt,this.minFilter=l!==void 0?l:Jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wh=new ln,Xh=new ca(1,1);Xh.compareFunction=515;var jh=new na,$h=new Go,qh=new aa,$c=[],qc=[],Yc=new Float32Array(16),Zc=new Float32Array(9),Jc=new Float32Array(4);function _s(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=$c[i];if(r===void 0&&(r=new Float32Array(i),$c[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function It(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Dt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ia(s,e){let t=qc[e];t===void 0&&(t=new Int32Array(e),qc[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function ad(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function od(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2fv(this.addr,e),Dt(t,e)}}function ld(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;s.uniform3fv(this.addr,e),Dt(t,e)}}function cd(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4fv(this.addr,e),Dt(t,e)}}function hd(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,n))return;Jc.set(n),s.uniformMatrix2fv(this.addr,!1,Jc),Dt(t,n)}}function ud(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,n))return;Zc.set(n),s.uniformMatrix3fv(this.addr,!1,Zc),Dt(t,n)}}function dd(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,n))return;Yc.set(n),s.uniformMatrix4fv(this.addr,!1,Yc),Dt(t,n)}}function pd(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function md(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2iv(this.addr,e),Dt(t,e)}}function fd(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3iv(this.addr,e),Dt(t,e)}}function gd(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4iv(this.addr,e),Dt(t,e)}}function yd(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function vd(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2uiv(this.addr,e),Dt(t,e)}}function _d(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3uiv(this.addr,e),Dt(t,e)}}function xd(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4uiv(this.addr,e),Dt(t,e)}}function Ed(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?Xh:Wh;t.setTexture2D(e||r,i)}function Md(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||$h,i)}function bd(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||qh,i)}function wd(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||jh,i)}function Sd(s,e){s.uniform1fv(this.addr,e)}function Td(s,e){let t=_s(e,this.size,2);s.uniform2fv(this.addr,t)}function Rd(s,e){let t=_s(e,this.size,3);s.uniform3fv(this.addr,t)}function Ad(s,e){let t=_s(e,this.size,4);s.uniform4fv(this.addr,t)}function Cd(s,e){let t=_s(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Pd(s,e){let t=_s(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Ld(s,e){let t=_s(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Id(s,e){s.uniform1iv(this.addr,e)}function Dd(s,e){s.uniform2iv(this.addr,e)}function Ud(s,e){s.uniform3iv(this.addr,e)}function Nd(s,e){s.uniform4iv(this.addr,e)}function Hd(s,e){s.uniform1uiv(this.addr,e)}function Od(s,e){s.uniform2uiv(this.addr,e)}function Bd(s,e){s.uniform3uiv(this.addr,e)}function kd(s,e){s.uniform4uiv(this.addr,e)}function Gd(s,e,t){let n=this.cache,i=e.length,r=Ia(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Wh,r[a])}function Fd(s,e,t){let n=this.cache,i=e.length,r=Ia(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||$h,r[a])}function zd(s,e,t){let n=this.cache,i=e.length,r=Ia(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||qh,r[a])}function Vd(s,e,t){let n=this.cache,i=e.length,r=Ia(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||jh,r[a])}var Vo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return ad;case 35664:return od;case 35665:return ld;case 35666:return cd;case 35674:return hd;case 35675:return ud;case 35676:return dd;case 5124:case 35670:return pd;case 35667:case 35671:return md;case 35668:case 35672:return fd;case 35669:case 35673:return gd;case 5125:return yd;case 36294:return vd;case 36295:return _d;case 36296:return xd;case 35678:case 36198:case 36298:case 36306:case 35682:return Ed;case 35679:case 36299:case 36307:return Md;case 35680:case 36300:case 36308:case 36293:return bd;case 36289:case 36303:case 36311:case 36292:return wd}})(t.type)}},Wo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return Sd;case 35664:return Td;case 35665:return Rd;case 35666:return Ad;case 35674:return Cd;case 35675:return Pd;case 35676:return Ld;case 5124:case 35670:return Id;case 35667:case 35671:return Dd;case 35668:case 35672:return Ud;case 35669:case 35673:return Nd;case 5125:return Hd;case 36294:return Od;case 36295:return Bd;case 36296:return kd;case 35678:case 36198:case 36298:case 36306:case 35682:return Gd;case 35679:case 36299:case 36307:return Fd;case 35680:case 36300:case 36308:case 36293:return zd;case 36289:case 36303:case 36311:case 36292:return Vd}})(t.type)}},Xo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},xo=/(\w+)(\])?(\[|\.)?/g;function Kc(s,e){s.seq.push(e),s.map[e.id]=e}function Wd(s,e,t){let n=s.name,i=n.length;for(xo.lastIndex=0;;){let r=xo.exec(n),a=xo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){Kc(t,c===void 0?new Vo(o,s,e):new Wo(o,s,e));break}{let h=t.map[o];h===void 0&&(h=new Xo(o),Kc(t,h)),t=h}}}var ls=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i);Wd(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Qc(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Xd=37297,jd=0;function eh(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(s.getShaderSource(e),a)}return i}function $d(s,e){let t=(function(n){let i=lt.getPrimaries(lt.workingColorSpace),r=lt.getPrimaries(n),a;switch(i===r?a="":i===Zr&&r===Yr?a="LinearDisplayP3ToLinearSRGB":i===Yr&&r===Zr&&(a="LinearSRGBToLinearDisplayP3"),n){case jn:case La:return[a,"LinearTransferOETF"];case bt:case Nl:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}})(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function qd(s,e){let t;switch(e){case xu:t="Linear";break;case Eu:t="Reinhard";break;case Mu:t="OptimizedCineon";break;case Dl:t="ACESFilmic";break;case wu:t="AgX";break;case bu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function es(s){return s!==""}function th(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yd=/^[ \t]*#include +<([\w\d./]+)>/gm;function jo(s){return s.replace(Yd,Jd)}var Zd=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Jd(s,e){let t=je[e];if(t===void 0){let n=Zd.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return jo(t)}var Kd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ih(s){return s.replace(Kd,Qd)}function Qd(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function sh(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ep(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(P){let N="SHADOWMAP_TYPE_BASIC";return P.shadowMapType===Ah?N="SHADOWMAP_TYPE_PCF":P.shadowMapType===Ll?N="SHADOWMAP_TYPE_PCF_SOFT":P.shadowMapType===Wn&&(N="SHADOWMAP_TYPE_VSM"),N})(t),c=(function(P){let N="ENVMAP_TYPE_CUBE";if(P.envMap)switch(P.envMapMode){case cs:case hs:N="ENVMAP_TYPE_CUBE";break;case Pa:N="ENVMAP_TYPE_CUBE_UV"}return N})(t),h=(function(P){let N="ENVMAP_MODE_REFLECTION";return P.envMap&&P.envMapMode===hs&&(N="ENVMAP_MODE_REFRACTION"),N})(t),u=(function(P){let N="ENVMAP_BLENDING_NONE";if(P.envMap)switch(P.combine){case Ch:N="ENVMAP_BLENDING_MULTIPLY";break;case vu:N="ENVMAP_BLENDING_MIX";break;case _u:N="ENVMAP_BLENDING_ADD"}return N})(t),d=(function(P){let N=P.envMapCubeUVHeight;if(N===null)return null;let H=Math.log2(N)-2,Y=1/N;return{texelWidth:1/(3*Math.max(Math.pow(2,H),112)),texelHeight:Y,maxMip:H}})(t),p=t.isWebGL2?"":(function(P){return[P.extensionDerivatives||P.envMapCubeUVHeight||P.bumpMap||P.normalMapTangentSpace||P.clearcoatNormalMap||P.flatShading||P.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(P.extensionFragDepth||P.logarithmicDepthBuffer)&&P.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",P.extensionDrawBuffers&&P.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(P.extensionShaderTextureLOD||P.envMap||P.transmission)&&P.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(es).join(`
`)})(t),f=(function(P){return[P.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(es).join(`
`)})(t),g=(function(P){let N=[];for(let H in P){let Y=P[H];Y!==!1&&N.push("#define "+H+" "+Y)}return N.join(`
`)})(r),m=i.createProgram(),_,y,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(es).join(`
`),_.length>0&&(_+=`
`),y=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(es).join(`
`),y.length>0&&(y+=`
`)):(_=[sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(es).join(`
`),y=[p,sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?je.tonemapping_pars_fragment:"",t.toneMapping!==oi?qd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,$d("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(es).join(`
`)),a=jo(a),a=th(a,t),a=nh(a,t),o=jo(o),o=th(o,t),o=nh(o,t),a=ih(a),o=ih(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,_=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let E=v+_+a,M=v+y+o,x=Qc(i,i.VERTEX_SHADER,E),b=Qc(i,i.FRAGMENT_SHADER,M);function T(P){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(m).trim(),H=i.getShaderInfoLog(x).trim(),Y=i.getShaderInfoLog(b).trim(),oe=!0,q=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(oe=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,x,b);else{let B=eh(i,x,"vertex"),k=eh(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+N+`
`+B+`
`+k)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):H!==""&&Y!==""||(q=!1);q&&(P.diagnostics={runnable:oe,programLog:N,vertexShader:{log:H,prefix:_},fragmentShader:{log:Y,prefix:y}})}i.deleteShader(x),i.deleteShader(b),I=new ls(i,m),U=(function(N,H){let Y={},oe=N.getProgramParameter(H,N.ACTIVE_ATTRIBUTES);for(let q=0;q<oe;q++){let B=N.getActiveAttrib(H,q),k=B.name,F=1;B.type===N.FLOAT_MAT2&&(F=2),B.type===N.FLOAT_MAT3&&(F=3),B.type===N.FLOAT_MAT4&&(F=4),Y[k]={type:B.type,location:N.getAttribLocation(H,k),locationSize:F}}return Y})(i,m)}let I,U;i.attachShader(m,x),i.attachShader(m,b),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m),this.getUniforms=function(){return I===void 0&&T(this),I},this.getAttributes=function(){return U===void 0&&T(this),U};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=i.getProgramParameter(m,Xd)),z},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jd++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=b,this}var tp=0,$o=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qo(e),t.set(e,n)),n}},qo=class{constructor(e){this.id=tp++,this.code=e,this.usedTimes=0}};function np(s,e,t,n,i,r,a){let o=new Vs,l=new $o,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,_,y,v,E){let M=v.fog,x=E.geometry,b=m.isMeshStandardMaterial?v.environment:null,T=(m.isMeshStandardMaterial?t:e).get(m.envMap||b),I=T&&T.mapping===Pa?T.image.height:null,U=f[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let z=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,P=z!==void 0?z.length:0,N,H,Y,oe,q=0;if(x.morphAttributes.position!==void 0&&(q=1),x.morphAttributes.normal!==void 0&&(q=2),x.morphAttributes.color!==void 0&&(q=3),U){let Et=Cn[U];N=Et.vertexShader,H=Et.fragmentShader}else N=m.vertexShader,H=m.fragmentShader,l.update(m),Y=l.getVertexShaderID(m),oe=l.getFragmentShaderID(m);let B=s.getRenderTarget(),k=E.isInstancedMesh===!0,F=E.isBatchedMesh===!0,Z=!!m.map,ve=!!m.matcap,w=!!T,R=!!m.aoMap,X=!!m.lightMap,ne=!!m.bumpMap,O=!!m.normalMap,se=!!m.displacementMap,W=!!m.emissiveMap,j=!!m.metalnessMap,K=!!m.roughnessMap,he=m.anisotropy>0,Q=m.clearcoat>0,S=m.iridescence>0,le=m.sheen>0,J=m.transmission>0,ie=he&&!!m.anisotropyMap,ge=Q&&!!m.clearcoatMap,xe=Q&&!!m.clearcoatNormalMap,Ee=Q&&!!m.clearcoatRoughnessMap,Se=S&&!!m.iridescenceMap,He=S&&!!m.iridescenceThicknessMap,Re=le&&!!m.sheenColorMap,Ae=le&&!!m.sheenRoughnessMap,ke=!!m.specularMap,ct=!!m.specularColorMap,Ie=!!m.specularIntensityMap,Ne=J&&!!m.transmissionMap,Ve=J&&!!m.thicknessMap,qt=!!m.gradientMap,Pt=!!m.alphaMap,G=m.alphaTest>0,we=!!m.alphaHash,Fe=!!m.extensions,$e=!!x.attributes.uv1,ee=!!x.attributes.uv2,xt=!!x.attributes.uv3,pt=oi;return m.toneMapped&&(B!==null&&B.isXRRenderTarget!==!0||(pt=s.toneMapping)),{isWebGL2:h,shaderID:U,shaderType:m.type,shaderName:m.name,vertexShader:N,fragmentShader:H,defines:m.defines,customVertexShaderID:Y,customFragmentShaderID:oe,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:F,instancing:k,instancingColor:k&&E.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:B===null?s.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:jn,map:Z,matcap:ve,envMap:w,envMapMode:w&&T.mapping,envMapCubeUVHeight:I,aoMap:R,lightMap:X,bumpMap:ne,normalMap:O,displacementMap:d&&se,emissiveMap:W,normalMapObjectSpace:O&&m.normalMapType===1,normalMapTangentSpace:O&&m.normalMapType===0,metalnessMap:j,roughnessMap:K,anisotropy:he,anisotropyMap:ie,clearcoat:Q,clearcoatMap:ge,clearcoatNormalMap:xe,clearcoatRoughnessMap:Ee,iridescence:S,iridescenceMap:Se,iridescenceThicknessMap:He,sheen:le,sheenColorMap:Re,sheenRoughnessMap:Ae,specularMap:ke,specularColorMap:ct,specularIntensityMap:Ie,transmission:J,transmissionMap:Ne,thicknessMap:Ve,gradientMap:qt,opaque:m.transparent===!1&&m.blending===1,alphaMap:Pt,alphaTest:G,alphaHash:we,combine:m.combine,mapUv:Z&&g(m.map.channel),aoMapUv:R&&g(m.aoMap.channel),lightMapUv:X&&g(m.lightMap.channel),bumpMapUv:ne&&g(m.bumpMap.channel),normalMapUv:O&&g(m.normalMap.channel),displacementMapUv:se&&g(m.displacementMap.channel),emissiveMapUv:W&&g(m.emissiveMap.channel),metalnessMapUv:j&&g(m.metalnessMap.channel),roughnessMapUv:K&&g(m.roughnessMap.channel),anisotropyMapUv:ie&&g(m.anisotropyMap.channel),clearcoatMapUv:ge&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:xe&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:He&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&g(m.sheenRoughnessMap.channel),specularMapUv:ke&&g(m.specularMap.channel),specularColorMapUv:ct&&g(m.specularColorMap.channel),specularIntensityMapUv:Ie&&g(m.specularIntensityMap.channel),transmissionMapUv:Ne&&g(m.transmissionMap.channel),thicknessMapUv:Ve&&g(m.thicknessMap.channel),alphaMapUv:Pt&&g(m.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(O||he),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,vertexUv1s:$e,vertexUv2s:ee,vertexUv3s:xt,pointsUvs:E.isPoints===!0&&!!x.attributes.uv&&(Z||Pt),fog:!!M,useFog:m.fog===!0,fogExp2:M&&M.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:E.isSkinnedMesh===!0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:q,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&y.length>0,shadowMapType:s.shadowMap.type,toneMapping:pt,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Z&&m.map.isVideoTexture===!0&&lt.getTransfer(m.map.colorSpace)===ut,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===Xt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:Fe&&m.extensions.derivatives===!0,extensionFragDepth:Fe&&m.extensions.fragDepth===!0,extensionDrawBuffers:Fe&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:Fe&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Fe&&m.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let _=[];if(m.shaderID?_.push(m.shaderID):(_.push(m.customVertexShaderID),_.push(m.customFragmentShaderID)),m.defines!==void 0)for(let y in m.defines)_.push(y),_.push(m.defines[y]);return m.isRawShaderMaterial===!1&&((function(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)})(_,m),(function(y,v){o.disableAll(),v.isWebGL2&&o.enable(0),v.supportsVertexTextures&&o.enable(1),v.instancing&&o.enable(2),v.instancingColor&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.skinning&&o.enable(4),v.morphTargets&&o.enable(5),v.morphNormals&&o.enable(6),v.morphColors&&o.enable(7),v.premultipliedAlpha&&o.enable(8),v.shadowMapEnabled&&o.enable(9),v.useLegacyLights&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),y.push(o.mask)})(_,m),_.push(s.outputColorSpace)),_.push(m.customProgramCacheKey),_.join()},getUniforms:function(m){let _=f[m.type],y;if(_){let v=Cn[_];y=Fu.clone(v.uniforms)}else y=m.uniforms;return y},acquireProgram:function(m,_){let y;for(let v=0,E=c.length;v<E;v++){let M=c[v];if(M.cacheKey===_){y=M,++y.usedTimes;break}}return y===void 0&&(y=new ep(s,_,m,r),c.push(y)),y},releaseProgram:function(m){if(--m.usedTimes==0){let _=c.indexOf(m);c[_]=c[c.length-1],c.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:c,dispose:function(){l.dispose()}}}function ip(){let s=new WeakMap;return{get:function(e){let t=s.get(e);return t===void 0&&(t={},s.set(e,t)),t},remove:function(e){s.delete(e)},update:function(e,t,n){s.get(e)[t]=n},dispose:function(){s=new WeakMap}}}function sp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function rh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ah(){let s=[],e=0,t=[],n=[],i=[];function r(a,o,l,c,h,u){let d=s[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},s[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,u){let d=r(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=r(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=s.length;a<o;a++){let l=s[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||sp),n.length>1&&n.sort(o||rh),i.length>1&&i.sort(o||rh)}}}function rp(){let s=new WeakMap;return{get:function(e,t){let n=s.get(e),i;return n===void 0?(i=new ah,s.set(e,[i])):t>=n.length?(i=new ah,n.push(i)):i=n[t],i},dispose:function(){s=new WeakMap}}}function ap(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ce};break;case"SpotLight":t={position:new C,direction:new C,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new C,halfWidth:new C,halfHeight:new C}}return s[e.id]=t,t}}}var op=0;function lp(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function cp(s,e){let t=new ap,n=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new C);let r=new C,a=new Ye,o=new Ye;return{setup:function(l,c){let h=0,u=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let p=0,f=0,g=0,m=0,_=0,y=0,v=0,E=0,M=0,x=0,b=0;l.sort(lp);let T=c===!0?Math.PI:1;for(let U=0,z=l.length;U<z;U++){let P=l[U],N=P.color,H=P.intensity,Y=P.distance,oe=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*H*T,u+=N.g*H*T,d+=N.b*H*T;else if(P.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(P.sh.coefficients[q],H);b++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity*T),P.castShadow){let B=P.shadow,k=n.get(P);k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,i.directionalShadow[p]=k,i.directionalShadowMap[p]=oe,i.directionalShadowMatrix[p]=P.shadow.matrix,y++}i.directional[p]=q,p++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(N).multiplyScalar(H*T),q.distance=Y,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,i.spot[g]=q;let B=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,B.updateMatrices(P),P.castShadow&&x++),i.spotLightMatrix[g]=B.matrix,P.castShadow){let k=n.get(P);k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,i.spotShadow[g]=k,i.spotShadowMap[g]=oe,E++}g++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(N).multiplyScalar(H),q.halfWidth.set(.5*P.width,0,0),q.halfHeight.set(0,.5*P.height,0),i.rectArea[m]=q,m++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity*T),q.distance=P.distance,q.decay=P.decay,P.castShadow){let B=P.shadow,k=n.get(P);k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,k.shadowCameraNear=B.camera.near,k.shadowCameraFar=B.camera.far,i.pointShadow[f]=k,i.pointShadowMap[f]=oe,i.pointShadowMatrix[f]=P.shadow.matrix,v++}i.point[f]=q,f++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(H*T),q.groundColor.copy(P.groundColor).multiplyScalar(H*T),i.hemi[_]=q,_++}}m>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;I.directionalLength===p&&I.pointLength===f&&I.spotLength===g&&I.rectAreaLength===m&&I.hemiLength===_&&I.numDirectionalShadows===y&&I.numPointShadows===v&&I.numSpotShadows===E&&I.numSpotMaps===M&&I.numLightProbes===b||(i.directional.length=p,i.spot.length=g,i.rectArea.length=m,i.point.length=f,i.hemi.length=_,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=E+M-x,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=b,I.directionalLength=p,I.pointLength=f,I.spotLength=g,I.rectAreaLength=m,I.hemiLength=_,I.numDirectionalShadows=y,I.numPointShadows=v,I.numSpotShadows=E,I.numSpotMaps=M,I.numLightProbes=b,i.version=op++)},setupView:function(l,c){let h=0,u=0,d=0,p=0,f=0,g=c.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){let y=l[m];if(y.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),h++}else if(y.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),a.copy(y.matrixWorld),a.premultiply(g),o.extractRotation(a),v.halfWidth.set(.5*y.width,0,0),v.halfHeight.set(0,.5*y.height,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let v=i.hemi[f];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),f++}}},state:i}}function oh(s,e){let t=new cp(s,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(r){t.setup(n,r)},setupLightsView:function(r){t.setupView(n,r)},pushLight:function(r){n.push(r)},pushShadow:function(r){i.push(r)}}}function hp(s,e){let t=new WeakMap;return{get:function(n,i=0){let r=t.get(n),a;return r===void 0?(a=new oh(s,e),t.set(n,[a])):i>=r.length?(a=new oh(s,e),r.push(a)):a=r[i],a},dispose:function(){t=new WeakMap}}}var Yo=class extends wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zo=class extends wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function up(s,e,t){let n=new ms,i=new fe,r=new fe,a=new ht,o=new Yo({depthPacking:3201}),l=new Zo,c={},h=t.maxTextureSize,u={[ci]:Xt,[Xt]:ci,2:2},d=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new at;f.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new A(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ah;let _=this.type;function y(x,b){let T=e.update(g);d.defines.VSM_SAMPLES!==x.blurSamples&&(d.defines.VSM_SAMPLES=x.blurSamples,p.defines.VSM_SAMPLES=x.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new $n(i.x,i.y)),d.uniforms.shadow_pass.value=x.map.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,s.setRenderTarget(x.mapPass),s.clear(),s.renderBufferDirect(b,null,T,d,g,null),p.uniforms.shadow_pass.value=x.mapPass.texture,p.uniforms.resolution.value=x.mapSize,p.uniforms.radius.value=x.radius,s.setRenderTarget(x.map),s.clear(),s.renderBufferDirect(b,null,T,p,g,null)}function v(x,b,T,I){let U=null,z=T.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(z!==void 0)U=z;else if(U=T.isPointLight===!0?l:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let P=U.uuid,N=b.uuid,H=c[P];H===void 0&&(H={},c[P]=H);let Y=H[N];Y===void 0&&(Y=U.clone(),H[N]=Y,b.addEventListener("dispose",M)),U=Y}return U.visible=b.visible,U.wireframe=b.wireframe,U.side=I===Wn?b.shadowSide!==null?b.shadowSide:b.side:b.shadowSide!==null?b.shadowSide:u[b.side],U.alphaMap=b.alphaMap,U.alphaTest=b.alphaTest,U.map=b.map,U.clipShadows=b.clipShadows,U.clippingPlanes=b.clippingPlanes,U.clipIntersection=b.clipIntersection,U.displacementMap=b.displacementMap,U.displacementScale=b.displacementScale,U.displacementBias=b.displacementBias,U.wireframeLinewidth=b.wireframeLinewidth,U.linewidth=b.linewidth,T.isPointLight===!0&&U.isMeshDistanceMaterial===!0&&(s.properties.get(U).light=T),U}function E(x,b,T,I,U){if(x.visible===!1)return;if(x.layers.test(b.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&U===Wn)&&(!x.frustumCulled||n.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,x.matrixWorld);let P=e.update(x),N=x.material;if(Array.isArray(N)){let H=P.groups;for(let Y=0,oe=H.length;Y<oe;Y++){let q=H[Y],B=N[q.materialIndex];if(B&&B.visible){let k=v(x,B,I,U);x.onBeforeShadow(s,x,b,T,P,k,q),s.renderBufferDirect(T,null,P,k,x,q),x.onAfterShadow(s,x,b,T,P,k,q)}}}else if(N.visible){let H=v(x,N,I,U);x.onBeforeShadow(s,x,b,T,P,H,null),s.renderBufferDirect(T,null,P,H,x,null),x.onAfterShadow(s,x,b,T,P,H,null)}}let z=x.children;for(let P=0,N=z.length;P<N;P++)E(z[P],b,T,I,U)}function M(x){x.target.removeEventListener("dispose",M);for(let b in c){let T=c[b],I=x.target.uuid;I in T&&(T[I].dispose(),delete T[I])}}this.render=function(x,b,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;let I=s.getRenderTarget(),U=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),P=s.state;P.setBlending(0),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=_!==Wn&&this.type===Wn,H=_===Wn&&this.type!==Wn;for(let Y=0,oe=x.length;Y<oe;Y++){let q=x[Y],B=q.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let k=B.getFrameExtents();if(i.multiply(k),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/k.x),i.x=r.x*k.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/k.y),i.y=r.y*k.y,B.mapSize.y=r.y)),B.map===null||N===!0||H===!0){let Z=this.type!==Wn?{minFilter:Jt,magFilter:Jt}:{};B.map!==null&&B.map.dispose(),B.map=new $n(i.x,i.y,Z),B.map.texture.name=q.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();let F=B.getViewportCount();for(let Z=0;Z<F;Z++){let ve=B.getViewport(Z);a.set(r.x*ve.x,r.y*ve.y,r.x*ve.z,r.y*ve.w),P.viewport(a),B.updateMatrices(q,Z),n=B.getFrustum(),E(b,T,B.camera,q,this.type)}B.isPointLightShadow!==!0&&this.type===Wn&&y(B,T),B.needsUpdate=!1}_=this.type,m.needsUpdate=!1,s.setRenderTarget(I,U,z)}}function dp(s,e,t){let n=t.isWebGL2,i=new function(){let S=!1,le=new ht,J=null,ie=new ht(0,0,0,0);return{setMask:function(ge){J===ge||S||(s.colorMask(ge,ge,ge,ge),J=ge)},setLocked:function(ge){S=ge},setClear:function(ge,xe,Ee,Se,He){He===!0&&(ge*=Se,xe*=Se,Ee*=Se),le.set(ge,xe,Ee,Se),ie.equals(le)===!1&&(s.clearColor(ge,xe,Ee,Se),ie.copy(le))},reset:function(){S=!1,J=null,ie.set(-1,0,0,0)}}},r=new function(){let S=!1,le=null,J=null,ie=null;return{setTest:function(ge){ge?ne(s.DEPTH_TEST):O(s.DEPTH_TEST)},setMask:function(ge){le===ge||S||(s.depthMask(ge),le=ge)},setFunc:function(ge){if(J!==ge){switch(ge){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:default:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL)}J=ge}},setLocked:function(ge){S=ge},setClear:function(ge){ie!==ge&&(s.clearDepth(ge),ie=ge)},reset:function(){S=!1,le=null,J=null,ie=null}}},a=new function(){let S=!1,le=null,J=null,ie=null,ge=null,xe=null,Ee=null,Se=null,He=null;return{setTest:function(Re){S||(Re?ne(s.STENCIL_TEST):O(s.STENCIL_TEST))},setMask:function(Re){le===Re||S||(s.stencilMask(Re),le=Re)},setFunc:function(Re,Ae,ke){J===Re&&ie===Ae&&ge===ke||(s.stencilFunc(Re,Ae,ke),J=Re,ie=Ae,ge=ke)},setOp:function(Re,Ae,ke){xe===Re&&Ee===Ae&&Se===ke||(s.stencilOp(Re,Ae,ke),xe=Re,Ee=Ae,Se=ke)},setLocked:function(Re){S=Re},setClear:function(Re){He!==Re&&(s.clearStencil(Re),He=Re)},reset:function(){S=!1,le=null,J=null,ie=null,ge=null,xe=null,Ee=null,Se=null,He=null}}},o=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,d=[],p=null,f=!1,g=null,m=null,_=null,y=null,v=null,E=null,M=null,x=new Ce(0,0,0),b=0,T=!1,I=null,U=null,z=null,P=null,N=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,oe=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(q)[1]),Y=oe>=1):q.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Y=oe>=2);let B=null,k={},F=s.getParameter(s.SCISSOR_BOX),Z=s.getParameter(s.VIEWPORT),ve=new ht().fromArray(F),w=new ht().fromArray(Z);function R(S,le,J,ie){let ge=new Uint8Array(4),xe=s.createTexture();s.bindTexture(S,xe),s.texParameteri(S,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(S,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ee=0;Ee<J;Ee++)!n||S!==s.TEXTURE_3D&&S!==s.TEXTURE_2D_ARRAY?s.texImage2D(le+Ee,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ge):s.texImage3D(le,0,s.RGBA,1,1,ie,0,s.RGBA,s.UNSIGNED_BYTE,ge);return xe}let X={};function ne(S){c[S]!==!0&&(s.enable(S),c[S]=!0)}function O(S){c[S]!==!1&&(s.disable(S),c[S]=!1)}X[s.TEXTURE_2D]=R(s.TEXTURE_2D,s.TEXTURE_2D,1),X[s.TEXTURE_CUBE_MAP]=R(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(X[s.TEXTURE_2D_ARRAY]=R(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),X[s.TEXTURE_3D]=R(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ne(s.DEPTH_TEST),r.setFunc(3),K(!1),he(1),ne(s.CULL_FACE),j(0);let se={[bi]:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};if(n)se[103]=s.MIN,se[104]=s.MAX;else{let S=e.get("EXT_blend_minmax");S!==null&&(se[103]=S.MIN_EXT,se[104]=S.MAX_EXT)}let W={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,[Po]:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,[Lo]:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function j(S,le,J,ie,ge,xe,Ee,Se,He,Re){if(S!==0){if(f===!1&&(ne(s.BLEND),f=!0),S===5)ge=ge||le,xe=xe||J,Ee=Ee||ie,le===m&&ge===v||(s.blendEquationSeparate(se[le],se[ge]),m=le,v=ge),J===_&&ie===y&&xe===E&&Ee===M||(s.blendFuncSeparate(W[J],W[ie],W[xe],W[Ee]),_=J,y=ie,E=xe,M=Ee),Se.equals(x)!==!1&&He===b||(s.blendColor(Se.r,Se.g,Se.b,He),x.copy(Se),b=He),g=S,T=!1;else if(S!==g||Re!==T){if(m===bi&&v===bi||(s.blendEquation(s.FUNC_ADD),m=bi,v=bi),Re)switch(S){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}_=null,y=null,E=null,M=null,x.set(0,0,0),b=0,g=S,T=Re}}else f===!0&&(O(s.BLEND),f=!1)}function K(S){I!==S&&(S?s.frontFace(s.CW):s.frontFace(s.CCW),I=S)}function he(S){S!==0?(ne(s.CULL_FACE),S!==U&&(S===1?s.cullFace(s.BACK):S===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):O(s.CULL_FACE),U=S}function Q(S,le,J){S?(ne(s.POLYGON_OFFSET_FILL),P===le&&N===J||(s.polygonOffset(le,J),P=le,N=J)):O(s.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:r,stencil:a},enable:ne,disable:O,bindFramebuffer:function(S,le){return h[S]!==le&&(s.bindFramebuffer(S,le),h[S]=le,n&&(S===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=le),S===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=le)),!0)},drawBuffers:function(S,le){let J=d,ie=!1;if(S)if(J=u.get(le),J===void 0&&(J=[],u.set(le,J)),S.isWebGLMultipleRenderTargets){let ge=S.texture;if(J.length!==ge.length||J[0]!==s.COLOR_ATTACHMENT0){for(let xe=0,Ee=ge.length;xe<Ee;xe++)J[xe]=s.COLOR_ATTACHMENT0+xe;J.length=ge.length,ie=!0}}else J[0]!==s.COLOR_ATTACHMENT0&&(J[0]=s.COLOR_ATTACHMENT0,ie=!0);else J[0]!==s.BACK&&(J[0]=s.BACK,ie=!0);ie&&(t.isWebGL2?s.drawBuffers(J):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(J))},useProgram:function(S){return p!==S&&(s.useProgram(S),p=S,!0)},setBlending:j,setMaterial:function(S,le){S.side===2?O(s.CULL_FACE):ne(s.CULL_FACE);let J=S.side===Xt;le&&(J=!J),K(J),S.blending===1&&S.transparent===!1?j(0):j(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),r.setFunc(S.depthFunc),r.setTest(S.depthTest),r.setMask(S.depthWrite),i.setMask(S.colorWrite);let ie=S.stencilWrite;a.setTest(ie),ie&&(a.setMask(S.stencilWriteMask),a.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),a.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),Q(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?ne(s.SAMPLE_ALPHA_TO_COVERAGE):O(s.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:K,setCullFace:he,setLineWidth:function(S){S!==z&&(Y&&s.lineWidth(S),z=S)},setPolygonOffset:Q,setScissorTest:function(S){S?ne(s.SCISSOR_TEST):O(s.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=s.TEXTURE0+H-1),B!==S&&(s.activeTexture(S),B=S)},bindTexture:function(S,le,J){J===void 0&&(J=B===null?s.TEXTURE0+H-1:B);let ie=k[J];ie===void 0&&(ie={type:void 0,texture:void 0},k[J]=ie),ie.type===S&&ie.texture===le||(B!==J&&(s.activeTexture(J),B=J),s.bindTexture(S,le||X[S]),ie.type=S,ie.texture=le)},unbindTexture:function(){let S=k[B];S!==void 0&&S.type!==void 0&&(s.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{s.compressedTexImage2D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{s.compressedTexImage3D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{s.texImage2D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{s.texImage3D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,le){let J=l.get(le);J===void 0&&(J=new WeakMap,l.set(le,J));let ie=J.get(S);ie===void 0&&(ie=s.getUniformBlockIndex(le,S.name),J.set(S,ie))},uniformBlockBinding:function(S,le){let J=l.get(le).get(S);o.get(le)!==J&&(s.uniformBlockBinding(le,J,S.__bindingPointIndex),o.set(le,J))},texStorage2D:function(){try{s.texStorage2D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{s.texStorage3D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{s.texSubImage2D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{s.texSubImage3D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){ve.equals(S)===!1&&(s.scissor(S.x,S.y,S.z,S.w),ve.copy(S))},viewport:function(S){w.equals(S)===!1&&(s.viewport(S.x,S.y,S.z,S.w),w.copy(S))},reset:function(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},B=null,k={},h={},u=new WeakMap,d=[],p=null,f=!1,g=null,m=null,_=null,y=null,v=null,E=null,M=null,x=new Ce(0,0,0),b=0,T=!1,I=null,U=null,z=null,P=null,N=null,ve.set(0,0,s.canvas.width,s.canvas.height),w.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),a.reset()}}}function pp(s,e,t,n,i,r,a){let o=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(w,R){return p?new OffscreenCanvas(w,R):Qr("canvas")}function g(w,R,X,ne){let O=1;if((w.width>ne||w.height>ne)&&(O=ne/Math.max(w.width,w.height)),O<1||R===!0){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let se=R?Kr:Math.floor,W=se(O*w.width),j=se(O*w.height);u===void 0&&(u=f(W,j));let K=X?f(W,j):u;return K.width=W,K.height=j,K.getContext("2d").drawImage(w,0,0,W,j),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+W+"x"+j+")."),K}return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w}return w}function m(w){return Bo(w.width)&&Bo(w.height)}function _(w,R){return w.generateMipmaps&&R&&w.minFilter!==Jt&&w.minFilter!==en}function y(w){s.generateMipmap(w)}function v(w,R,X,ne,O=!1){if(o===!1)return R;if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let se=R;if(R===s.RED&&(X===s.FLOAT&&(se=s.R32F),X===s.HALF_FLOAT&&(se=s.R16F),X===s.UNSIGNED_BYTE&&(se=s.R8)),R===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(se=s.R8UI),X===s.UNSIGNED_SHORT&&(se=s.R16UI),X===s.UNSIGNED_INT&&(se=s.R32UI),X===s.BYTE&&(se=s.R8I),X===s.SHORT&&(se=s.R16I),X===s.INT&&(se=s.R32I)),R===s.RG&&(X===s.FLOAT&&(se=s.RG32F),X===s.HALF_FLOAT&&(se=s.RG16F),X===s.UNSIGNED_BYTE&&(se=s.RG8)),R===s.RGBA){let W=O?qr:lt.getTransfer(ne);X===s.FLOAT&&(se=s.RGBA32F),X===s.HALF_FLOAT&&(se=s.RGBA16F),X===s.UNSIGNED_BYTE&&(se=W===ut?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(se=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(se=s.RGB5_A1)}return se!==s.R16F&&se!==s.R32F&&se!==s.RG16F&&se!==s.RG32F&&se!==s.RGBA16F&&se!==s.RGBA32F||e.get("EXT_color_buffer_float"),se}function E(w,R,X){return _(w,X)===!0||w.isFramebufferTexture&&w.minFilter!==Jt&&w.minFilter!==en?Math.log2(Math.max(R.width,R.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?R.mipmaps.length:1}function M(w){return w===Jt||w===ql||w===Xa?s.NEAREST:s.LINEAR}function x(w){let R=w.target;R.removeEventListener("dispose",x),(function(X){let ne=n.get(X);if(ne.__webglInit===void 0)return;let O=X.source,se=d.get(O);if(se){let W=se[ne.__cacheKey];W.usedTimes--,W.usedTimes===0&&T(X),Object.keys(se).length===0&&d.delete(O)}n.remove(X)})(R),R.isVideoTexture&&h.delete(R)}function b(w){let R=w.target;R.removeEventListener("dispose",b),(function(X){let ne=X.texture,O=n.get(X),se=n.get(ne);if(se.__webglTexture!==void 0&&(s.deleteTexture(se.__webglTexture),a.memory.textures--),X.depthTexture&&X.depthTexture.dispose(),X.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(O.__webglFramebuffer[W]))for(let j=0;j<O.__webglFramebuffer[W].length;j++)s.deleteFramebuffer(O.__webglFramebuffer[W][j]);else s.deleteFramebuffer(O.__webglFramebuffer[W]);O.__webglDepthbuffer&&s.deleteRenderbuffer(O.__webglDepthbuffer[W])}else{if(Array.isArray(O.__webglFramebuffer))for(let W=0;W<O.__webglFramebuffer.length;W++)s.deleteFramebuffer(O.__webglFramebuffer[W]);else s.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&s.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&s.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let W=0;W<O.__webglColorRenderbuffer.length;W++)O.__webglColorRenderbuffer[W]&&s.deleteRenderbuffer(O.__webglColorRenderbuffer[W]);O.__webglDepthRenderbuffer&&s.deleteRenderbuffer(O.__webglDepthRenderbuffer)}if(X.isWebGLMultipleRenderTargets)for(let W=0,j=ne.length;W<j;W++){let K=n.get(ne[W]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(ne[W])}n.remove(ne),n.remove(X)})(R)}function T(w){let R=n.get(w);s.deleteTexture(R.__webglTexture);let X=w.source;delete d.get(X)[R.__cacheKey],a.memory.textures--}let I=0;function U(w,R){let X=n.get(w);if(w.isVideoTexture&&(function(ne){let O=a.render.frame;h.get(ne)!==O&&(h.set(ne,O),ne.update())})(w),w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){let ne=w.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(ne.complete!==!1)return void oe(X,w,R);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+R)}let z={[hi]:s.REPEAT,[Xn]:s.CLAMP_TO_EDGE,[Uo]:s.MIRRORED_REPEAT},P={[Jt]:s.NEAREST,[ql]:s.NEAREST_MIPMAP_NEAREST,[Xa]:s.NEAREST_MIPMAP_LINEAR,[en]:s.LINEAR,[Su]:s.LINEAR_MIPMAP_NEAREST,[Xr]:s.LINEAR_MIPMAP_LINEAR},N={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function H(w,R,X){if(X?(s.texParameteri(w,s.TEXTURE_WRAP_S,z[R.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,z[R.wrapT]),w!==s.TEXTURE_3D&&w!==s.TEXTURE_2D_ARRAY||s.texParameteri(w,s.TEXTURE_WRAP_R,z[R.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,P[R.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,P[R.minFilter])):(s.texParameteri(w,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(w,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),w!==s.TEXTURE_3D&&w!==s.TEXTURE_2D_ARRAY||s.texParameteri(w,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),R.wrapS===Xn&&R.wrapT===Xn||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(w,s.TEXTURE_MAG_FILTER,M(R.magFilter)),s.texParameteri(w,s.TEXTURE_MIN_FILTER,M(R.minFilter)),R.minFilter!==Jt&&R.minFilter!==en&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),R.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,N[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ne=e.get("EXT_texture_filter_anisotropic");if(R.magFilter===Jt||R.minFilter!==Xa&&R.minFilter!==Xr||R.type===ri&&e.has("OES_texture_float_linear")===!1||o===!1&&R.type===Fs&&e.has("OES_texture_half_float_linear")===!1)return;(R.anisotropy>1||n.get(R).__currentAnisotropy)&&(s.texParameterf(w,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy)}}function Y(w,R){let X=!1;w.__webglInit===void 0&&(w.__webglInit=!0,R.addEventListener("dispose",x));let ne=R.source,O=d.get(ne);O===void 0&&(O={},d.set(ne,O));let se=(function(W){let j=[];return j.push(W.wrapS),j.push(W.wrapT),j.push(W.wrapR||0),j.push(W.magFilter),j.push(W.minFilter),j.push(W.anisotropy),j.push(W.internalFormat),j.push(W.format),j.push(W.type),j.push(W.generateMipmaps),j.push(W.premultiplyAlpha),j.push(W.flipY),j.push(W.unpackAlignment),j.push(W.colorSpace),j.join()})(R);if(se!==w.__cacheKey){O[se]===void 0&&(O[se]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),O[se].usedTimes++;let W=O[w.__cacheKey];W!==void 0&&(O[w.__cacheKey].usedTimes--,W.usedTimes===0&&T(R)),w.__cacheKey=se,w.__webglTexture=O[se].texture}return X}function oe(w,R,X){let ne=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ne=s.TEXTURE_3D);let O=Y(w,R),se=R.source;t.bindTexture(ne,w.__webglTexture,s.TEXTURE0+X);let W=n.get(se);if(se.version!==W.__version||O===!0){t.activeTexture(s.TEXTURE0+X);let j=lt.getPrimaries(lt.workingColorSpace),K=R.colorSpace===Ln?null:lt.getPrimaries(R.colorSpace),he=R.colorSpace===Ln||j===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Q=(function(Ae){return!o&&(Ae.wrapS!==Xn||Ae.wrapT!==Xn||Ae.minFilter!==Jt&&Ae.minFilter!==en)})(R)&&m(R.image)===!1,S=g(R.image,Q,!1,i.maxTextureSize);S=ve(R,S);let le=m(S)||o,J=r.convert(R.format,R.colorSpace),ie,ge=r.convert(R.type),xe=v(R.internalFormat,J,ge,R.colorSpace,R.isVideoTexture);H(ne,R,le);let Ee=R.mipmaps,Se=o&&R.isVideoTexture!==!0&&xe!==Bh,He=W.__version===void 0||O===!0,Re=E(R,S,le);if(R.isDepthTexture)xe=s.DEPTH_COMPONENT,o?xe=R.type===ri?s.DEPTH_COMPONENT32F:R.type===si?s.DEPTH_COMPONENT24:R.type===Ri?s.DEPTH24_STENCIL8:s.DEPTH_COMPONENT16:R.type===ri&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),R.format===Ai&&xe===s.DEPTH_COMPONENT&&R.type!==Ul&&R.type!==si&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),R.type=si,ge=r.convert(R.type)),R.format===us&&xe===s.DEPTH_COMPONENT&&(xe=s.DEPTH_STENCIL,R.type!==Ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),R.type=Ri,ge=r.convert(R.type))),He&&(Se?t.texStorage2D(s.TEXTURE_2D,1,xe,S.width,S.height):t.texImage2D(s.TEXTURE_2D,0,xe,S.width,S.height,0,J,ge,null));else if(R.isDataTexture)if(Ee.length>0&&le){Se&&He&&t.texStorage2D(s.TEXTURE_2D,Re,xe,Ee[0].width,Ee[0].height);for(let Ae=0,ke=Ee.length;Ae<ke;Ae++)ie=Ee[Ae],Se?t.texSubImage2D(s.TEXTURE_2D,Ae,0,0,ie.width,ie.height,J,ge,ie.data):t.texImage2D(s.TEXTURE_2D,Ae,xe,ie.width,ie.height,0,J,ge,ie.data);R.generateMipmaps=!1}else Se?(He&&t.texStorage2D(s.TEXTURE_2D,Re,xe,S.width,S.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,J,ge,S.data)):t.texImage2D(s.TEXTURE_2D,0,xe,S.width,S.height,0,J,ge,S.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Se&&He&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Re,xe,Ee[0].width,Ee[0].height,S.depth);for(let Ae=0,ke=Ee.length;Ae<ke;Ae++)ie=Ee[Ae],R.format!==Pn?J!==null?Se?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ae,0,0,0,ie.width,ie.height,S.depth,J,ie.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ae,xe,ie.width,ie.height,S.depth,0,ie.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?t.texSubImage3D(s.TEXTURE_2D_ARRAY,Ae,0,0,0,ie.width,ie.height,S.depth,J,ge,ie.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Ae,xe,ie.width,ie.height,S.depth,0,J,ge,ie.data)}else{Se&&He&&t.texStorage2D(s.TEXTURE_2D,Re,xe,Ee[0].width,Ee[0].height);for(let Ae=0,ke=Ee.length;Ae<ke;Ae++)ie=Ee[Ae],R.format!==Pn?J!==null?Se?t.compressedTexSubImage2D(s.TEXTURE_2D,Ae,0,0,ie.width,ie.height,J,ie.data):t.compressedTexImage2D(s.TEXTURE_2D,Ae,xe,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?t.texSubImage2D(s.TEXTURE_2D,Ae,0,0,ie.width,ie.height,J,ge,ie.data):t.texImage2D(s.TEXTURE_2D,Ae,xe,ie.width,ie.height,0,J,ge,ie.data)}else if(R.isDataArrayTexture)Se?(He&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Re,xe,S.width,S.height,S.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,S.width,S.height,S.depth,J,ge,S.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,xe,S.width,S.height,S.depth,0,J,ge,S.data);else if(R.isData3DTexture)Se?(He&&t.texStorage3D(s.TEXTURE_3D,Re,xe,S.width,S.height,S.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,S.width,S.height,S.depth,J,ge,S.data)):t.texImage3D(s.TEXTURE_3D,0,xe,S.width,S.height,S.depth,0,J,ge,S.data);else if(R.isFramebufferTexture){if(He)if(Se)t.texStorage2D(s.TEXTURE_2D,Re,xe,S.width,S.height);else{let Ae=S.width,ke=S.height;for(let ct=0;ct<Re;ct++)t.texImage2D(s.TEXTURE_2D,ct,xe,Ae,ke,0,J,ge,null),Ae>>=1,ke>>=1}}else if(Ee.length>0&&le){Se&&He&&t.texStorage2D(s.TEXTURE_2D,Re,xe,Ee[0].width,Ee[0].height);for(let Ae=0,ke=Ee.length;Ae<ke;Ae++)ie=Ee[Ae],Se?t.texSubImage2D(s.TEXTURE_2D,Ae,0,0,J,ge,ie):t.texImage2D(s.TEXTURE_2D,Ae,xe,J,ge,ie);R.generateMipmaps=!1}else Se?(He&&t.texStorage2D(s.TEXTURE_2D,Re,xe,S.width,S.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,J,ge,S)):t.texImage2D(s.TEXTURE_2D,0,xe,J,ge,S);_(R,le)&&y(ne),W.__version=se.version,R.onUpdate&&R.onUpdate(R)}w.__version=R.version}function q(w,R,X,ne,O,se){let W=r.convert(X.format,X.colorSpace),j=r.convert(X.type),K=v(X.internalFormat,W,j,X.colorSpace);if(!n.get(R).__hasExternalTextures){let he=Math.max(1,R.width>>se),Q=Math.max(1,R.height>>se);O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?t.texImage3D(O,se,K,he,Q,R.depth,0,W,j,null):t.texImage2D(O,se,K,he,Q,0,W,j,null)}t.bindFramebuffer(s.FRAMEBUFFER,w),Z(R)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,O,n.get(X).__webglTexture,0,F(R)):(O===s.TEXTURE_2D||O>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,O,n.get(X).__webglTexture,se),t.bindFramebuffer(s.FRAMEBUFFER,null)}function B(w,R,X){if(s.bindRenderbuffer(s.RENDERBUFFER,w),R.depthBuffer&&!R.stencilBuffer){let ne=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(X||Z(R)){let O=R.depthTexture;O&&O.isDepthTexture&&(O.type===ri?ne=s.DEPTH_COMPONENT32F:O.type===si&&(ne=s.DEPTH_COMPONENT24));let se=F(R);Z(R)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se,ne,R.width,R.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,se,ne,R.width,R.height)}else s.renderbufferStorage(s.RENDERBUFFER,ne,R.width,R.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,w)}else if(R.depthBuffer&&R.stencilBuffer){let ne=F(R);X&&Z(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,s.DEPTH24_STENCIL8,R.width,R.height):Z(R)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,s.DEPTH24_STENCIL8,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,w)}else{let ne=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let O=0;O<ne.length;O++){let se=ne[O],W=r.convert(se.format,se.colorSpace),j=r.convert(se.type),K=v(se.internalFormat,W,j,se.colorSpace),he=F(R);X&&Z(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,he,K,R.width,R.height):Z(R)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,he,K,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,K,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function k(w){let R=n.get(w),X=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!R.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");(function(ne,O){if(O&&O.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,ne),!O.depthTexture||!O.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(O.depthTexture).__webglTexture&&O.depthTexture.image.width===O.width&&O.depthTexture.image.height===O.height||(O.depthTexture.image.width=O.width,O.depthTexture.image.height=O.height,O.depthTexture.needsUpdate=!0),U(O.depthTexture,0);let se=n.get(O.depthTexture).__webglTexture,W=F(O);if(O.depthTexture.format===Ai)Z(O)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else{if(O.depthTexture.format!==us)throw new Error("Unknown depthTexture format");Z(O)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0)}})(R.__webglFramebuffer,w)}else if(X){R.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[ne]),R.__webglDepthbuffer[ne]=s.createRenderbuffer(),B(R.__webglDepthbuffer[ne],w,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer=s.createRenderbuffer(),B(R.__webglDepthbuffer,w,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function F(w){return Math.min(i.maxSamples,w.samples)}function Z(w){let R=n.get(w);return o&&w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ve(w,R){let X=w.colorSpace,ne=w.format,O=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Ho||X!==jn&&X!==Ln&&(lt.getTransfer(X)===ut?o===!1?e.has("EXT_sRGB")===!0&&ne===Pn?(w.format=Ho,w.minFilter=en,w.generateMipmaps=!1):R=ea.sRGBToLinear(R):ne===Pn&&O===Ti||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),R}this.allocateTextureUnit=function(){let w=I;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),I+=1,w},this.resetTextureUnits=function(){I=0},this.setTexture2D=U,this.setTexture2DArray=function(w,R){let X=n.get(w);w.version>0&&X.__version!==w.version?oe(X,w,R):t.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+R)},this.setTexture3D=function(w,R){let X=n.get(w);w.version>0&&X.__version!==w.version?oe(X,w,R):t.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+R)},this.setTextureCube=function(w,R){let X=n.get(w);w.version>0&&X.__version!==w.version?(function(ne,O,se){if(O.image.length!==6)return;let W=Y(ne,O),j=O.source;t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+se);let K=n.get(j);if(j.version!==K.__version||W===!0){t.activeTexture(s.TEXTURE0+se);let he=lt.getPrimaries(lt.workingColorSpace),Q=O.colorSpace===Ln?null:lt.getPrimaries(O.colorSpace),S=O.colorSpace===Ln||he===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,O.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,O.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,S);let le=O.isCompressedTexture||O.image[0].isCompressedTexture,J=O.image[0]&&O.image[0].isDataTexture,ie=[];for(let Ie=0;Ie<6;Ie++)ie[Ie]=le||J?J?O.image[Ie].image:O.image[Ie]:g(O.image[Ie],!1,!0,i.maxCubemapSize),ie[Ie]=ve(O,ie[Ie]);let ge=ie[0],xe=m(ge)||o,Ee=r.convert(O.format,O.colorSpace),Se=r.convert(O.type),He=v(O.internalFormat,Ee,Se,O.colorSpace),Re=o&&O.isVideoTexture!==!0,Ae=K.__version===void 0||W===!0,ke,ct=E(O,ge,xe);if(H(s.TEXTURE_CUBE_MAP,O,xe),le){Re&&Ae&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ct,He,ge.width,ge.height);for(let Ie=0;Ie<6;Ie++){ke=ie[Ie].mipmaps;for(let Ne=0;Ne<ke.length;Ne++){let Ve=ke[Ne];O.format!==Pn?Ee!==null?Re?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Ne,0,0,Ve.width,Ve.height,Ee,Ve.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Ne,He,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Ne,0,0,Ve.width,Ve.height,Ee,Se,Ve.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Ne,He,Ve.width,Ve.height,0,Ee,Se,Ve.data)}}}else{ke=O.mipmaps,Re&&Ae&&(ke.length>0&&ct++,t.texStorage2D(s.TEXTURE_CUBE_MAP,ct,He,ie[0].width,ie[0].height));for(let Ie=0;Ie<6;Ie++)if(J){Re?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ie[Ie].width,ie[Ie].height,Ee,Se,ie[Ie].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,He,ie[Ie].width,ie[Ie].height,0,Ee,Se,ie[Ie].data);for(let Ne=0;Ne<ke.length;Ne++){let Ve=ke[Ne].image[Ie].image;Re?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Ne+1,0,0,Ve.width,Ve.height,Ee,Se,Ve.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Ne+1,He,Ve.width,Ve.height,0,Ee,Se,Ve.data)}}else{Re?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,Ee,Se,ie[Ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,He,Ee,Se,ie[Ie]);for(let Ne=0;Ne<ke.length;Ne++){let Ve=ke[Ne];Re?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Ne+1,0,0,Ee,Se,Ve.image[Ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Ne+1,He,Ee,Se,Ve.image[Ie])}}}_(O,xe)&&y(s.TEXTURE_CUBE_MAP),K.__version=j.version,O.onUpdate&&O.onUpdate(O)}ne.__version=O.version})(X,w,R):t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+R)},this.rebindTextures=function(w,R,X){let ne=n.get(w);R!==void 0&&q(ne.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&k(w)},this.setupRenderTarget=function(w){let R=w.texture,X=n.get(w),ne=n.get(R);w.addEventListener("dispose",b),w.isWebGLMultipleRenderTargets!==!0&&(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=R.version,a.memory.textures++);let O=w.isWebGLCubeRenderTarget===!0,se=w.isWebGLMultipleRenderTargets===!0,W=m(w)||o;if(O){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(o&&R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let K=0;K<R.mipmaps.length;K++)X.__webglFramebuffer[j][K]=s.createFramebuffer()}else X.__webglFramebuffer[j]=s.createFramebuffer()}else{if(o&&R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<R.mipmaps.length;j++)X.__webglFramebuffer[j]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(se)if(i.drawBuffers){let j=w.texture;for(let K=0,he=j.length;K<he;K++){let Q=n.get(j[K]);Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&Z(w)===!1){let j=se?R:[R];X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let he=j[K];X.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[K]);let Q=r.convert(he.format,he.colorSpace),S=r.convert(he.type),le=v(he.internalFormat,Q,S,he.colorSpace,w.isXRRenderTarget===!0),J=F(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,le,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,X.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),B(X.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(O){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),H(s.TEXTURE_CUBE_MAP,R,W);for(let j=0;j<6;j++)if(o&&R.mipmaps&&R.mipmaps.length>0)for(let K=0;K<R.mipmaps.length;K++)q(X.__webglFramebuffer[j][K],w,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,K);else q(X.__webglFramebuffer[j],w,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);_(R,W)&&y(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){let j=w.texture;for(let K=0,he=j.length;K<he;K++){let Q=j[K],S=n.get(Q);t.bindTexture(s.TEXTURE_2D,S.__webglTexture),H(s.TEXTURE_2D,Q,W),q(X.__webglFramebuffer,w,Q,s.COLOR_ATTACHMENT0+K,s.TEXTURE_2D,0),_(Q,W)&&y(s.TEXTURE_2D)}t.unbindTexture()}else{let j=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?j=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(j,ne.__webglTexture),H(j,R,W),o&&R.mipmaps&&R.mipmaps.length>0)for(let K=0;K<R.mipmaps.length;K++)q(X.__webglFramebuffer[K],w,R,s.COLOR_ATTACHMENT0,j,K);else q(X.__webglFramebuffer,w,R,s.COLOR_ATTACHMENT0,j,0);_(R,W)&&y(j),t.unbindTexture()}w.depthBuffer&&k(w)},this.updateRenderTargetMipmap=function(w){let R=m(w)||o,X=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let ne=0,O=X.length;ne<O;ne++){let se=X[ne];if(_(se,R)){let W=w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,j=n.get(se).__webglTexture;t.bindTexture(W,j),y(W),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(o&&w.samples>0&&Z(w)===!1){let R=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],X=w.width,ne=w.height,O=s.COLOR_BUFFER_BIT,se=[],W=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=n.get(w),K=w.isWebGLMultipleRenderTargets===!0;if(K)for(let he=0;he<R.length;he++)t.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,j.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let he=0;he<R.length;he++){se.push(s.COLOR_ATTACHMENT0+he),w.depthBuffer&&se.push(W);let Q=j.__ignoreDepthValues!==void 0&&j.__ignoreDepthValues;if(Q===!1&&(w.depthBuffer&&(O|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&(O|=s.STENCIL_BUFFER_BIT)),K&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,j.__webglColorRenderbuffer[he]),Q===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[W]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[W])),K){let S=n.get(R[he]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,S,0)}s.blitFramebuffer(0,0,X,ne,0,0,X,ne,O,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,se)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let he=0;he<R.length;he++){t.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,j.__webglColorRenderbuffer[he]);let Q=n.get(R[he]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,j.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,Q,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=k,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Z}function mp(s,e,t){let n=t.isWebGL2;return{convert:function(i,r=""){let a,o=lt.getTransfer(r);if(i===Ti)return s.UNSIGNED_BYTE;if(i===Ih)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Dh)return s.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return s.BYTE;if(i===1011)return s.SHORT;if(i===Ul)return s.UNSIGNED_SHORT;if(i===Lh)return s.INT;if(i===si)return s.UNSIGNED_INT;if(i===ri)return s.FLOAT;if(i===Fs)return n?s.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(i===1021)return s.ALPHA;if(i===Pn)return s.RGBA;if(i===1024)return s.LUMINANCE;if(i===1025)return s.LUMINANCE_ALPHA;if(i===Ai)return s.DEPTH_COMPONENT;if(i===us)return s.DEPTH_STENCIL;if(i===Ho)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(i===1028)return s.RED;if(i===Nh)return s.RED_INTEGER;if(i===1030)return s.RG;if(i===Hh)return s.RG_INTEGER;if(i===Oh)return s.RGBA_INTEGER;if(i===ja||i===$a||i===qa||i===Ya)if(o===ut){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(i===ja)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$a)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ya)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(i===ja)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$a)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ya)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===Yl||i===Zl||i===Jl||i===Kl){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(i===Yl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===Bh)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===Ql||i===ec){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(i===Ql)return o===ut?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===ec)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(i===tc||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===dc||i===pc||i===mc){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(i===tc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ic)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ac)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mc)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===Za||i===fc||i===gc){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(i===Za)return o===ut?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===yc||i===vc||i===_c){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(i===Za)return a.COMPRESSED_RED_RGTC1_EXT;if(i===yc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_c)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===Ri?n?s.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[i]!==void 0?s[i]:null}}}var Jo=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Le=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},fp={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),_=this._getHandJoint(c,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ko=class extends Un{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,g=t.getContextAttributes(),m=null,_=null,y=[],v=[],E=new fe,M=null,x=new Wt;x.layers.enable(1),x.viewport=new ht;let b=new Wt;b.layers.enable(2),b.viewport=new ht;let T=[x,b],I=new Jo;I.layers.enable(1),I.layers.enable(2);let U=null,z=null;function P(F){let Z=v.indexOf(F.inputSource);if(Z===-1)return;let ve=y[Z];ve!==void 0&&(ve.update(F.inputSource,F.frame,c||a),ve.dispatchEvent({type:F.type,data:F.inputSource}))}function N(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",H);for(let F=0;F<y.length;F++){let Z=v[F];Z!==null&&(v[F]=null,y[F].disconnect(Z))}U=null,z=null,e.setRenderTarget(m),p=null,d=null,u=null,i=null,_=null,k.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}function H(F){for(let Z=0;Z<F.removed.length;Z++){let ve=F.removed[Z],w=v.indexOf(ve);w>=0&&(v[w]=null,y[w].disconnect(ve))}for(let Z=0;Z<F.added.length;Z++){let ve=F.added[Z],w=v.indexOf(ve);if(w===-1){for(let X=0;X<y.length;X++){if(X>=v.length){v.push(ve),w=X;break}if(v[X]===null){v[X]=ve,w=X;break}}if(w===-1)break}let R=y[w];R&&R.connect(ve)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let Z=y[F];return Z===void 0&&(Z=new Os,y[F]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(F){let Z=y[F];return Z===void 0&&(Z=new Os,y[F]=Z),Z.getGripSpace()},this.getHand=function(F){let Z=y[F];return Z===void 0&&(Z=new Os,y[F]=Z),Z.getHandSpace()},this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(F){if(i=F,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",N),i.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(E),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let Z={antialias:i.renderState.layers!==void 0||g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,Z),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new $n(p.framebufferWidth,p.framebufferHeight,{format:Pn,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let Z=null,ve=null,w=null;g.depth&&(w=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=g.stencil?us:Ai,ve=g.stencil?Ri:si);let R={colorFormat:t.RGBA8,depthFormat:w,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(R),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new $n(d.textureWidth,d.textureHeight,{format:Pn,type:Ti,depthTexture:new ca(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0}),e.properties.get(_).__ignoreDepthValues=d.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),k.setContext(i),k.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let Y=new C,oe=new C;function q(F,Z){Z===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(Z.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(i===null)return;I.near=b.near=x.near=F.near,I.far=b.far=x.far=F.far,U===I.near&&z===I.far||(i.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,z=I.far);let Z=F.parent,ve=I.cameras;q(I,Z);for(let w=0;w<ve.length;w++)q(ve[w],Z);ve.length===2?(function(w,R,X){Y.setFromMatrixPosition(R.matrixWorld),oe.setFromMatrixPosition(X.matrixWorld);let ne=Y.distanceTo(oe),O=R.projectionMatrix.elements,se=X.projectionMatrix.elements,W=O[14]/(O[10]-1),j=O[14]/(O[10]+1),K=(O[9]+1)/O[5],he=(O[9]-1)/O[5],Q=(O[8]-1)/O[0],S=(se[8]+1)/se[0],le=W*Q,J=W*S,ie=ne/(-Q+S),ge=ie*-Q;R.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(ge),w.translateZ(ie),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert();let xe=W+ie,Ee=j+ie,Se=le-ge,He=J+(ne-ge),Re=K*j/Ee*xe,Ae=he*j/Ee*xe;w.projectionMatrix.makePerspective(Se,He,Re,Ae,xe,Ee),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()})(I,x,b):I.projectionMatrix.copy(x.projectionMatrix),(function(w,R,X){X===null?w.matrix.copy(R.matrixWorld):(w.matrix.copy(X.matrixWorld),w.matrix.invert(),w.matrix.multiply(R.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(R.projectionMatrix),w.projectionMatrixInverse.copy(R.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*zs*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)})(F,I,Z)},this.getCamera=function(){return I},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(F){l=F,d!==null&&(d.fixedFoveation=F),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=F)};let B=null,k=new Vh;k.setAnimationLoop((function(F,Z){if(h=Z.getViewerPose(c||a),f=Z,h!==null){let ve=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let w=!1;ve.length!==I.cameras.length&&(I.cameras.length=0,w=!0);for(let R=0;R<ve.length;R++){let X=ve[R],ne=null;if(p!==null)ne=p.getViewport(X);else{let se=u.getViewSubImage(d,X);ne=se.viewport,R===0&&(e.setRenderTargetTextures(_,se.colorTexture,d.ignoreDepthValues?void 0:se.depthStencilTexture),e.setRenderTarget(_))}let O=T[R];O===void 0&&(O=new Wt,O.layers.enable(R),O.viewport=new ht,T[R]=O),O.matrix.fromArray(X.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(X.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(ne.x,ne.y,ne.width,ne.height),R===0&&(I.matrix.copy(O.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),w===!0&&I.cameras.push(O)}}for(let ve=0;ve<y.length;ve++){let w=v[ve],R=y[ve];w!==null&&R!==void 0&&R.update(w,Z,c||a)}B&&B(F,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),f=null})),this.setAnimationLoop=function(F){B=F},this.dispose=function(){}}};function gp(s,e){function t(i,r){i.matrixAutoUpdate===!0&&i.updateMatrix(),r.value.copy(i.matrix)}function n(i,r){i.opacity.value=r.opacity,r.color&&i.diffuse.value.copy(r.color),r.emissive&&i.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(i.map.value=r.map,t(r.map,i.mapTransform)),r.alphaMap&&(i.alphaMap.value=r.alphaMap,t(r.alphaMap,i.alphaMapTransform)),r.bumpMap&&(i.bumpMap.value=r.bumpMap,t(r.bumpMap,i.bumpMapTransform),i.bumpScale.value=r.bumpScale,r.side===Xt&&(i.bumpScale.value*=-1)),r.normalMap&&(i.normalMap.value=r.normalMap,t(r.normalMap,i.normalMapTransform),i.normalScale.value.copy(r.normalScale),r.side===Xt&&i.normalScale.value.negate()),r.displacementMap&&(i.displacementMap.value=r.displacementMap,t(r.displacementMap,i.displacementMapTransform),i.displacementScale.value=r.displacementScale,i.displacementBias.value=r.displacementBias),r.emissiveMap&&(i.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,i.emissiveMapTransform)),r.specularMap&&(i.specularMap.value=r.specularMap,t(r.specularMap,i.specularMapTransform)),r.alphaTest>0&&(i.alphaTest.value=r.alphaTest);let a=e.get(r).envMap;if(a&&(i.envMap.value=a,i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=r.reflectivity,i.ior.value=r.ior,i.refractionRatio.value=r.refractionRatio),r.lightMap){i.lightMap.value=r.lightMap;let o=s._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=r.lightMapIntensity*o,t(r.lightMap,i.lightMapTransform)}r.aoMap&&(i.aoMap.value=r.aoMap,i.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,r){r.color.getRGB(i.fogColor.value,zh(s)),r.isFog?(i.fogNear.value=r.near,i.fogFar.value=r.far):r.isFogExp2&&(i.fogDensity.value=r.density)},refreshMaterialUniforms:function(i,r,a,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?n(i,r):r.isMeshToonMaterial?(n(i,r),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,r)):r.isMeshPhongMaterial?(n(i,r),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,r)):r.isMeshStandardMaterial?(n(i,r),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,r),r.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Xt&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,r,l)):r.isMeshMatcapMaterial?(n(i,r),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,r)):r.isMeshDepthMaterial?n(i,r):r.isMeshDistanceMaterial?(n(i,r),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,r)):r.isMeshNormalMaterial?n(i,r):r.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,r),r.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,r)):r.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,r,a,o):r.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,r):r.isShadowMaterial?(i.color.value.copy(r.color),i.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function yp(s,e,t,n){let i={},r={},a=[],o=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(u,d,p,f){let g=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let _=f[m];if(typeof g=="number"||typeof g=="boolean"){if(_!==g)return f[m]=g,!0}else if(_.equals(g)===!1)return _.copy(g),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),s.deleteBuffer(i[d.id]),delete i[d.id],delete r[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(m){let _=m.uniforms,y=0,v=16;for(let M=0,x=_.length;M<x;M++){let b=Array.isArray(_[M])?_[M]:[_[M]];for(let T=0,I=b.length;T<I;T++){let U=b[T],z=Array.isArray(U.value)?U.value:[U.value];for(let P=0,N=z.length;P<N;P++){let H=c(z[P]),Y=y%v;Y!==0&&v-Y<H.boundary&&(y+=v-Y),U.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=H.storage}}}let E=y%v;E>0&&(y+=v-E),m.__size=y,m.__cache={}})(u),p=(function(m){let _=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=_;let y=s.createBuffer(),v=m.__size,E=m.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,v,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,y),y})(u),i[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let g=e.render.frame;r[u.id]!==g&&((function(m){let _=i[m.id],y=m.uniforms,v=m.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let E=0,M=y.length;E<M;E++){let x=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,T=x.length;b<T;b++){let I=x[b];if(l(I,E,b,v)===!0){let U=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],P=0;for(let N=0;N<z.length;N++){let H=z[N],Y=c(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,U+P,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,P),P+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)})(u),r[u.id]=g)},dispose:function(){for(let u in i)s.deleteBuffer(i[u]);a=[],i={},r={}}}}var Xs=class{constructor(e={}){let{canvas:t=Tu(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e,d;this.isWebGLRenderer=!0,d=n!==null?n.getContextAttributes().alpha:a;let p=new Uint32Array(4),f=new Int32Array(4),g=null,m=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bt,this._useLegacyLights=!1,this.toneMapping=oi,this.toneMappingExposure=1;let v=this,E=!1,M=0,x=0,b=null,T=-1,I=null,U=new ht,z=new ht,P=null,N=new Ce(0),H=0,Y=t.width,oe=t.height,q=1,B=null,k=null,F=new ht(0,0,Y,oe),Z=new ht(0,0,Y,oe),ve=!1,w=new ms,R=!1,X=!1,ne=null,O=new Ye,se=new fe,W=new C,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function K(){return b===null?q:1}let he,Q,S,le,J,ie,ge,xe,Ee,Se,He,Re,Ae,ke,ct,Ie,Ne,Ve,qt,Pt,G,we,Fe,$e,ee=n;function xt(L,te){for(let ce=0;ce<L.length;ce++){let ye=L[ce],ue=t.getContext(ye,te);if(ue!==null)return ue}return null}try{let L={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",On,!1),t.addEventListener("webglcontextrestored",gn,!1),t.addEventListener("webglcontextcreationerror",kt,!1),ee===null){let te=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&te.shift(),ee=xt(te,L),ee===null)throw xt(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ee instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ee.getShaderPrecisionFormat===void 0&&(ee.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}function pt(){he=new Ku(ee),Q=new qu(ee,he,e),he.init(Q),we=new mp(ee,he,Q),S=new dp(ee,he,Q),le=new td(ee),J=new ip,ie=new pp(ee,he,S,J,Q,we,le),ge=new Zu(v),xe=new Ju(v),Ee=new Wu(ee,Q),Fe=new ju(ee,he,Ee,Q),Se=new Qu(ee,Ee,le,Fe),He=new rd(ee,Se,Ee,le),qt=new sd(ee,Q,ie),Ie=new Yu(J),Re=new np(v,ge,xe,he,Q,Fe,Ie),Ae=new gp(v,J),ke=new rp,ct=new hp(he,Q),Ve=new Xu(v,ge,xe,S,He,d,l),Ne=new up(v,He,Q),$e=new yp(ee,le,Q,S),Pt=new $u(ee,he,le,Q),G=new ed(ee,he,le,Q),le.programs=Re.programs,v.capabilities=Q,v.extensions=he,v.properties=J,v.renderLists=ke,v.shadowMap=Ne,v.state=S,v.info=le}pt();let Et=new Ko(v,ee);function On(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function gn(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let L=le.autoReset,te=Ne.enabled,ce=Ne.autoUpdate,ye=Ne.needsUpdate,ue=Ne.type;pt(),le.autoReset=L,Ne.enabled=te,Ne.autoUpdate=ce,Ne.needsUpdate=ye,Ne.type=ue}function kt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function re(L){let te=L.target;te.removeEventListener("dispose",re),(function(ce){(function(ye){let ue=J.get(ye).programs;ue!==void 0&&(ue.forEach((function(be){Re.releaseProgram(be)})),ye.isShaderMaterial&&Re.releaseShaderCache(ye))})(ce),J.remove(ce)})(te)}function D(L,te,ce){L.transparent===!0&&L.side===2&&L.forceSinglePass===!1?(L.side=Xt,L.needsUpdate=!0,st(L,te,ce),L.side=ci,L.needsUpdate=!0,st(L,te,ce),L.side=2):st(L,te,ce)}this.xr=Et,this.getContext=function(){return ee},this.getContextAttributes=function(){return ee.getContextAttributes()},this.forceContextLoss=function(){let L=he.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=he.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(L){L!==void 0&&(q=L,this.setSize(Y,oe,!1))},this.getSize=function(L){return L.set(Y,oe)},this.setSize=function(L,te,ce=!0){Et.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Y=L,oe=te,t.width=Math.floor(L*q),t.height=Math.floor(te*q),ce===!0&&(t.style.width=L+"px",t.style.height=te+"px"),this.setViewport(0,0,L,te))},this.getDrawingBufferSize=function(L){return L.set(Y*q,oe*q).floor()},this.setDrawingBufferSize=function(L,te,ce){Y=L,oe=te,q=ce,t.width=Math.floor(L*ce),t.height=Math.floor(te*ce),this.setViewport(0,0,L,te)},this.getCurrentViewport=function(L){return L.copy(U)},this.getViewport=function(L){return L.copy(F)},this.setViewport=function(L,te,ce,ye){L.isVector4?F.set(L.x,L.y,L.z,L.w):F.set(L,te,ce,ye),S.viewport(U.copy(F).multiplyScalar(q).floor())},this.getScissor=function(L){return L.copy(Z)},this.setScissor=function(L,te,ce,ye){L.isVector4?Z.set(L.x,L.y,L.z,L.w):Z.set(L,te,ce,ye),S.scissor(z.copy(Z).multiplyScalar(q).floor())},this.getScissorTest=function(){return ve},this.setScissorTest=function(L){S.setScissorTest(ve=L)},this.setOpaqueSort=function(L){B=L},this.setTransparentSort=function(L){k=L},this.getClearColor=function(L){return L.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(L=!0,te=!0,ce=!0){let ye=0;if(L){let ue=!1;if(b!==null){let be=b.texture.format;ue=be===Oh||be===Hh||be===Nh}if(ue){let be=b.texture.type,Be=be===Ti||be===si||be===Ul||be===Ri||be===Ih||be===Dh,Xe=Ve.getClearColor(),Ze=Ve.getClearAlpha(),Ke=Xe.r,Qe=Xe.g,et=Xe.b;Be?(p[0]=Ke,p[1]=Qe,p[2]=et,p[3]=Ze,ee.clearBufferuiv(ee.COLOR,0,p)):(f[0]=Ke,f[1]=Qe,f[2]=et,f[3]=Ze,ee.clearBufferiv(ee.COLOR,0,f))}else ye|=ee.COLOR_BUFFER_BIT}te&&(ye|=ee.DEPTH_BUFFER_BIT),ce&&(ye|=ee.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",On,!1),t.removeEventListener("webglcontextrestored",gn,!1),t.removeEventListener("webglcontextcreationerror",kt,!1),ke.dispose(),ct.dispose(),J.dispose(),ge.dispose(),xe.dispose(),He.dispose(),Fe.dispose(),$e.dispose(),Re.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",V),Et.removeEventListener("sessionend",me),ne&&(ne.dispose(),ne=null),_e.stop()},this.renderBufferDirect=function(L,te,ce,ye,ue,be){te===null&&(te=j);let Be=ue.isMesh&&ue.matrixWorld.determinant()<0,Xe=(function(Lt,un,Kt,tt,it){un.isScene!==!0&&(un=j),ie.resetTextureUnits();let ws=un.fog,Fa=tt.isMeshStandardMaterial?un.environment:null,lu=b===null?v.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:jn,or=(tt.isMeshStandardMaterial?xe:ge).get(tt.envMap||Fa),cu=tt.vertexColors===!0&&!!Kt.attributes.color&&Kt.attributes.color.itemSize===4,hu=!!Kt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),uu=!!Kt.morphAttributes.position,du=!!Kt.morphAttributes.normal,pu=!!Kt.morphAttributes.color,Fl=oi;tt.toneMapped&&(b!==null&&b.isXRRenderTarget!==!0||(Fl=v.toneMapping));let zl=Kt.morphAttributes.position||Kt.morphAttributes.normal||Kt.morphAttributes.color,mu=zl!==void 0?zl.length:0,rt=J.get(tt),fu=m.state.lights;if(R===!0&&(X===!0||Lt!==I)){let dn=Lt===I&&tt.id===T;Ie.setState(tt,Lt,dn)}let vn=!1;tt.version===rt.__version?rt.needsLights&&rt.lightsStateVersion!==fu.state.version||rt.outputColorSpace!==lu||it.isBatchedMesh&&rt.batching===!1?vn=!0:it.isBatchedMesh||rt.batching!==!0?it.isInstancedMesh&&rt.instancing===!1?vn=!0:it.isInstancedMesh||rt.instancing!==!0?it.isSkinnedMesh&&rt.skinning===!1?vn=!0:it.isSkinnedMesh||rt.skinning!==!0?it.isInstancedMesh&&rt.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&rt.instancingColor===!1&&it.instanceColor!==null||rt.envMap!==or||tt.fog===!0&&rt.fog!==ws?vn=!0:rt.numClippingPlanes===void 0||rt.numClippingPlanes===Ie.numPlanes&&rt.numIntersection===Ie.numIntersection?(rt.vertexAlphas!==cu||rt.vertexTangents!==hu||rt.morphTargets!==uu||rt.morphNormals!==du||rt.morphColors!==pu||rt.toneMapping!==Fl||Q.isWebGL2===!0&&rt.morphTargetsCount!==mu)&&(vn=!0):vn=!0:vn=!0:vn=!0:vn=!0:(vn=!0,rt.__version=tt.version);let gi=rt.currentProgram;vn===!0&&(gi=st(tt,un,it));let Vl=!1,Ss=!1,za=!1,Ft=gi.getUniforms(),yi=rt.uniforms;if(S.useProgram(gi.program)&&(Vl=!0,Ss=!0,za=!0),tt.id!==T&&(T=tt.id,Ss=!0),Vl||I!==Lt){Ft.setValue(ee,"projectionMatrix",Lt.projectionMatrix),Ft.setValue(ee,"viewMatrix",Lt.matrixWorldInverse);let dn=Ft.map.cameraPosition;dn!==void 0&&dn.setValue(ee,W.setFromMatrixPosition(Lt.matrixWorld)),Q.logarithmicDepthBuffer&&Ft.setValue(ee,"logDepthBufFC",2/(Math.log(Lt.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ft.setValue(ee,"isOrthographic",Lt.isOrthographicCamera===!0),I!==Lt&&(I=Lt,Ss=!0,za=!0)}if(it.isSkinnedMesh){Ft.setOptional(ee,it,"bindMatrix"),Ft.setOptional(ee,it,"bindMatrixInverse");let dn=it.skeleton;dn&&(Q.floatVertexTextures?(dn.boneTexture===null&&dn.computeBoneTexture(),Ft.setValue(ee,"boneTexture",dn.boneTexture,ie)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}it.isBatchedMesh&&(Ft.setOptional(ee,it,"batchingTexture"),Ft.setValue(ee,"batchingTexture",it._matricesTexture,ie));let Va=Kt.morphAttributes;(Va.position!==void 0||Va.normal!==void 0||Va.color!==void 0&&Q.isWebGL2===!0)&&qt.update(it,Kt,gi),(Ss||rt.receiveShadow!==it.receiveShadow)&&(rt.receiveShadow=it.receiveShadow,Ft.setValue(ee,"receiveShadow",it.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(yi.envMap.value=or,yi.flipEnvMap.value=or.isCubeTexture&&or.isRenderTargetTexture===!1?-1:1),Ss&&(Ft.setValue(ee,"toneMappingExposure",v.toneMappingExposure),rt.needsLights&&(_n=za,(An=yi).ambientLightColor.needsUpdate=_n,An.lightProbe.needsUpdate=_n,An.directionalLights.needsUpdate=_n,An.directionalLightShadows.needsUpdate=_n,An.pointLights.needsUpdate=_n,An.pointLightShadows.needsUpdate=_n,An.spotLights.needsUpdate=_n,An.spotLightShadows.needsUpdate=_n,An.rectAreaLights.needsUpdate=_n,An.hemisphereLights.needsUpdate=_n),ws&&tt.fog===!0&&Ae.refreshFogUniforms(yi,ws),Ae.refreshMaterialUniforms(yi,tt,q,oe,ne),ls.upload(ee,sn(rt),yi,ie));var An,_n;if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(ls.upload(ee,sn(rt),yi,ie),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ft.setValue(ee,"center",it.center),Ft.setValue(ee,"modelViewMatrix",it.modelViewMatrix),Ft.setValue(ee,"normalMatrix",it.normalMatrix),Ft.setValue(ee,"modelMatrix",it.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let dn=tt.uniformsGroups;for(let Wa=0,gu=dn.length;Wa<gu;Wa++)if(Q.isWebGL2){let Wl=dn[Wa];$e.update(Wl,gi),$e.bind(Wl,gi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return gi})(L,te,ce,ye,ue);S.setMaterial(ye,Be);let Ze=ce.index,Ke=1;if(ye.wireframe===!0){if(Ze=Se.getWireframeAttribute(ce),Ze===void 0)return;Ke=2}let Qe=ce.drawRange,et=ce.attributes.position,mt=Qe.start*Ke,yn=(Qe.start+Qe.count)*Ke;be!==null&&(mt=Math.max(mt,be.start*Ke),yn=Math.min(yn,(be.start+be.count)*Ke)),Ze!==null?(mt=Math.max(mt,0),yn=Math.min(yn,Ze.count)):et!=null&&(mt=Math.max(mt,0),yn=Math.min(yn,et.count));let Bn=yn-mt;if(Bn<0||Bn===1/0)return;let fi;Fe.setup(ue,ye,Xe,ce,Ze);let ft=Pt;if(Ze!==null&&(fi=Ee.get(Ze),ft=G,ft.setIndex(fi)),ue.isMesh)ye.wireframe===!0?(S.setLineWidth(ye.wireframeLinewidth*K()),ft.setMode(ee.LINES)):ft.setMode(ee.TRIANGLES);else if(ue.isLine){let Lt=ye.linewidth;Lt===void 0&&(Lt=1),S.setLineWidth(Lt*K()),ue.isLineSegments?ft.setMode(ee.LINES):ue.isLineLoop?ft.setMode(ee.LINE_LOOP):ft.setMode(ee.LINE_STRIP)}else ue.isPoints?ft.setMode(ee.POINTS):ue.isSprite&&ft.setMode(ee.TRIANGLES);if(ue.isBatchedMesh)ft.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else if(ue.isInstancedMesh)ft.renderInstances(mt,Bn,ue.count);else if(ce.isInstancedBufferGeometry){let Lt=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,un=Math.min(ce.instanceCount,Lt);ft.renderInstances(mt,Bn,un)}else ft.render(mt,Bn)},this.compile=function(L,te,ce=null){ce===null&&(ce=L),m=ct.get(ce),m.init(),y.push(m),ce.traverseVisible((function(ue){ue.isLight&&ue.layers.test(te.layers)&&(m.pushLight(ue),ue.castShadow&&m.pushShadow(ue))})),L!==ce&&L.traverseVisible((function(ue){ue.isLight&&ue.layers.test(te.layers)&&(m.pushLight(ue),ue.castShadow&&m.pushShadow(ue))})),m.setupLights(v._useLegacyLights);let ye=new Set;return L.traverse((function(ue){let be=ue.material;if(be)if(Array.isArray(be))for(let Be=0;Be<be.length;Be++){let Xe=be[Be];D(Xe,ce,ue),ye.add(Xe)}else D(be,ce,ue),ye.add(be)})),y.pop(),m=null,ye},this.compileAsync=function(L,te,ce=null){let ye=this.compile(L,te,ce);return new Promise((ue=>{function be(){ye.forEach((function(Be){J.get(Be).currentProgram.isReady()&&ye.delete(Be)})),ye.size!==0?setTimeout(be,10):ue(L)}he.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)}))};let $=null;function V(){_e.stop()}function me(){_e.start()}let _e=new Vh;function De(L,te,ce,ye){if(L.visible===!1)return;if(L.layers.test(te.layers)){if(L.isGroup)ce=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(te);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||w.intersectsSprite(L)){ye&&W.setFromMatrixPosition(L.matrixWorld).applyMatrix4(O);let be=He.update(L),Be=L.material;Be.visible&&g.push(L,be,Be,ce,W.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||w.intersectsObject(L))){let be=He.update(L),Be=L.material;if(ye&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),W.copy(L.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),W.copy(be.boundingSphere.center)),W.applyMatrix4(L.matrixWorld).applyMatrix4(O)),Array.isArray(Be)){let Xe=be.groups;for(let Ze=0,Ke=Xe.length;Ze<Ke;Ze++){let Qe=Xe[Ze],et=Be[Qe.materialIndex];et&&et.visible&&g.push(L,be,et,ce,W.z,Qe)}}else Be.visible&&g.push(L,be,Be,ce,W.z,null)}}let ue=L.children;for(let be=0,Be=ue.length;be<Be;be++)De(ue[be],te,ce,ye)}function Pe(L,te,ce,ye){let ue=L.opaque,be=L.transmissive,Be=L.transparent;m.setupLightsView(ce),R===!0&&Ie.setGlobalState(v.clippingPlanes,ce),be.length>0&&(function(Xe,Ze,Ke,Qe){if((Ke.isScene===!0?Ke.overrideMaterial:null)!==null)return;let mt=Q.isWebGL2;ne===null&&(ne=new $n(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")?Fs:Ti,minFilter:Xr,samples:mt?4:0})),v.getDrawingBufferSize(se),mt?ne.setSize(se.x,se.y):ne.setSize(Kr(se.x),Kr(se.y));let yn=v.getRenderTarget();v.setRenderTarget(ne),v.getClearColor(N),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear();let Bn=v.toneMapping;v.toneMapping=oi,We(Xe,Ke,Qe),ie.updateMultisampleRenderTarget(ne),ie.updateRenderTargetMipmap(ne);let fi=!1;for(let ft=0,Lt=Ze.length;ft<Lt;ft++){let un=Ze[ft],Kt=un.object,tt=un.geometry,it=un.material,ws=un.group;if(it.side===2&&Kt.layers.test(Qe.layers)){let Fa=it.side;it.side=Xt,it.needsUpdate=!0,qe(Kt,Ke,Qe,tt,it,ws),it.side=Fa,it.needsUpdate=!0,fi=!0}}fi===!0&&(ie.updateMultisampleRenderTarget(ne),ie.updateRenderTargetMipmap(ne)),v.setRenderTarget(yn),v.setClearColor(N,H),v.toneMapping=Bn})(ue,be,te,ce),ye&&S.viewport(U.copy(ye)),ue.length>0&&We(ue,te,ce),be.length>0&&We(be,te,ce),Be.length>0&&We(Be,te,ce),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function We(L,te,ce){let ye=te.isScene===!0?te.overrideMaterial:null;for(let ue=0,be=L.length;ue<be;ue++){let Be=L[ue],Xe=Be.object,Ze=Be.geometry,Ke=ye===null?Be.material:ye,Qe=Be.group;Xe.layers.test(ce.layers)&&qe(Xe,te,ce,Ze,Ke,Qe)}}function qe(L,te,ce,ye,ue,be){L.onBeforeRender(v,te,ce,ye,ue,be),L.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ue.onBeforeRender(v,te,ce,ye,L,be),ue.transparent===!0&&ue.side===2&&ue.forceSinglePass===!1?(ue.side=Xt,ue.needsUpdate=!0,v.renderBufferDirect(ce,te,ye,ue,L,be),ue.side=ci,ue.needsUpdate=!0,v.renderBufferDirect(ce,te,ye,ue,L,be),ue.side=2):v.renderBufferDirect(ce,te,ye,ue,L,be),L.onAfterRender(v,te,ce,ye,ue,be)}function st(L,te,ce){te.isScene!==!0&&(te=j);let ye=J.get(L),ue=m.state.lights,be=m.state.shadowsArray,Be=ue.state.version,Xe=Re.getParameters(L,ue.state,be,te,ce),Ze=Re.getProgramCacheKey(Xe),Ke=ye.programs;ye.environment=L.isMeshStandardMaterial?te.environment:null,ye.fog=te.fog,ye.envMap=(L.isMeshStandardMaterial?xe:ge).get(L.envMap||ye.environment),Ke===void 0&&(L.addEventListener("dispose",re),Ke=new Map,ye.programs=Ke);let Qe=Ke.get(Ze);if(Qe!==void 0){if(ye.currentProgram===Qe&&ye.lightsStateVersion===Be)return Gt(L,Xe),Qe}else Xe.uniforms=Re.getUniforms(L),L.onBuild(ce,Xe,v),L.onBeforeCompile(Xe,v),Qe=Re.acquireProgram(Xe,Ze),Ke.set(Ze,Qe),ye.uniforms=Xe.uniforms;let et=ye.uniforms;return(L.isShaderMaterial||L.isRawShaderMaterial)&&L.clipping!==!0||(et.clippingPlanes=Ie.uniform),Gt(L,Xe),ye.needsLights=(function(mt){return mt.isMeshLambertMaterial||mt.isMeshToonMaterial||mt.isMeshPhongMaterial||mt.isMeshStandardMaterial||mt.isShadowMaterial||mt.isShaderMaterial&&mt.lights===!0})(L),ye.lightsStateVersion=Be,ye.needsLights&&(et.ambientLightColor.value=ue.state.ambient,et.lightProbe.value=ue.state.probe,et.directionalLights.value=ue.state.directional,et.directionalLightShadows.value=ue.state.directionalShadow,et.spotLights.value=ue.state.spot,et.spotLightShadows.value=ue.state.spotShadow,et.rectAreaLights.value=ue.state.rectArea,et.ltc_1.value=ue.state.rectAreaLTC1,et.ltc_2.value=ue.state.rectAreaLTC2,et.pointLights.value=ue.state.point,et.pointLightShadows.value=ue.state.pointShadow,et.hemisphereLights.value=ue.state.hemi,et.directionalShadowMap.value=ue.state.directionalShadowMap,et.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,et.spotShadowMap.value=ue.state.spotShadowMap,et.spotLightMatrix.value=ue.state.spotLightMatrix,et.spotLightMap.value=ue.state.spotLightMap,et.pointShadowMap.value=ue.state.pointShadowMap,et.pointShadowMatrix.value=ue.state.pointShadowMatrix),ye.currentProgram=Qe,ye.uniformsList=null,Qe}function sn(L){if(L.uniformsList===null){let te=L.currentProgram.getUniforms();L.uniformsList=ls.seqWithValue(te.seq,L.uniforms)}return L.uniformsList}function Gt(L,te){let ce=J.get(L);ce.outputColorSpace=te.outputColorSpace,ce.batching=te.batching,ce.instancing=te.instancing,ce.instancingColor=te.instancingColor,ce.skinning=te.skinning,ce.morphTargets=te.morphTargets,ce.morphNormals=te.morphNormals,ce.morphColors=te.morphColors,ce.morphTargetsCount=te.morphTargetsCount,ce.numClippingPlanes=te.numClippingPlanes,ce.numIntersection=te.numClipIntersection,ce.vertexAlphas=te.vertexAlphas,ce.vertexTangents=te.vertexTangents,ce.toneMapping=te.toneMapping}_e.setAnimationLoop((function(L){$&&$(L)})),typeof self<"u"&&_e.setContext(self),this.setAnimationLoop=function(L){$=L,Et.setAnimationLoop(L),L===null?_e.stop():_e.start()},Et.addEventListener("sessionstart",V),Et.addEventListener("sessionend",me),this.render=function(L,te){if(te!==void 0&&te.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(E===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(te),te=Et.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,te,b),m=ct.get(L,y.length),m.init(),y.push(m),O.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),w.setFromProjectionMatrix(O),X=this.localClippingEnabled,R=Ie.init(this.clippingPlanes,X),g=ke.get(L,_.length),g.init(),_.push(g),De(L,te,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(B,k),this.info.render.frame++,R===!0&&Ie.beginShadows();let ce=m.state.shadowsArray;if(Ne.render(ce,L,te),R===!0&&Ie.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ve.render(g,L),m.setupLights(v._useLegacyLights),te.isArrayCamera){let ye=te.cameras;for(let ue=0,be=ye.length;ue<be;ue++){let Be=ye[ue];Pe(g,L,Be,Be.viewport)}}else Pe(g,L,te);b!==null&&(ie.updateMultisampleRenderTarget(b),ie.updateRenderTargetMipmap(b)),L.isScene===!0&&L.onAfterRender(v,L,te),Fe.resetDefaultState(),T=-1,I=null,y.pop(),m=y.length>0?y[y.length-1]:null,_.pop(),g=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(L,te,ce){J.get(L.texture).__webglTexture=te,J.get(L.depthTexture).__webglTexture=ce;let ye=J.get(L);ye.__hasExternalTextures=!0,ye.__hasExternalTextures&&(ye.__autoAllocateDepthBuffer=ce===void 0,ye.__autoAllocateDepthBuffer||he.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ye.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,te){let ce=J.get(L);ce.__webglFramebuffer=te,ce.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(L,te=0,ce=0){b=L,M=te,x=ce;let ye=!0,ue=null,be=!1,Be=!1;if(L){let Xe=J.get(L);Xe.__useDefaultFramebuffer!==void 0?(S.bindFramebuffer(ee.FRAMEBUFFER,null),ye=!1):Xe.__webglFramebuffer===void 0?ie.setupRenderTarget(L):Xe.__hasExternalTextures&&ie.rebindTextures(L,J.get(L.texture).__webglTexture,J.get(L.depthTexture).__webglTexture);let Ze=L.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Be=!0);let Ke=J.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(ue=Array.isArray(Ke[te])?Ke[te][ce]:Ke[te],be=!0):ue=Q.isWebGL2&&L.samples>0&&ie.useMultisampledRTT(L)===!1?J.get(L).__webglMultisampledFramebuffer:Array.isArray(Ke)?Ke[ce]:Ke,U.copy(L.viewport),z.copy(L.scissor),P=L.scissorTest}else U.copy(F).multiplyScalar(q).floor(),z.copy(Z).multiplyScalar(q).floor(),P=ve;if(S.bindFramebuffer(ee.FRAMEBUFFER,ue)&&Q.drawBuffers&&ye&&S.drawBuffers(L,ue),S.viewport(U),S.scissor(z),S.setScissorTest(P),be){let Xe=J.get(L.texture);ee.framebufferTexture2D(ee.FRAMEBUFFER,ee.COLOR_ATTACHMENT0,ee.TEXTURE_CUBE_MAP_POSITIVE_X+te,Xe.__webglTexture,ce)}else if(Be){let Xe=J.get(L.texture),Ze=te||0;ee.framebufferTextureLayer(ee.FRAMEBUFFER,ee.COLOR_ATTACHMENT0,Xe.__webglTexture,ce||0,Ze)}T=-1},this.readRenderTargetPixels=function(L,te,ce,ye,ue,be,Be){if(!L||!L.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=J.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Be!==void 0&&(Xe=Xe[Be]),Xe){S.bindFramebuffer(ee.FRAMEBUFFER,Xe);try{let Ze=L.texture,Ke=Ze.format,Qe=Ze.type;if(Ke!==Pn&&we.convert(Ke)!==ee.getParameter(ee.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let et=Qe===Fs&&(he.has("EXT_color_buffer_half_float")||Q.isWebGL2&&he.has("EXT_color_buffer_float"));if(!(Qe===Ti||we.convert(Qe)===ee.getParameter(ee.IMPLEMENTATION_COLOR_READ_TYPE)||Qe===ri&&(Q.isWebGL2||he.has("OES_texture_float")||he.has("WEBGL_color_buffer_float"))||et))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");te>=0&&te<=L.width-ye&&ce>=0&&ce<=L.height-ue&&ee.readPixels(te,ce,ye,ue,we.convert(Ke),we.convert(Qe),be)}finally{let Ze=b!==null?J.get(b).__webglFramebuffer:null;S.bindFramebuffer(ee.FRAMEBUFFER,Ze)}}},this.copyFramebufferToTexture=function(L,te,ce=0){let ye=Math.pow(2,-ce),ue=Math.floor(te.image.width*ye),be=Math.floor(te.image.height*ye);ie.setTexture2D(te,0),ee.copyTexSubImage2D(ee.TEXTURE_2D,ce,0,0,L.x,L.y,ue,be),S.unbindTexture()},this.copyTextureToTexture=function(L,te,ce,ye=0){let ue=te.image.width,be=te.image.height,Be=we.convert(ce.format),Xe=we.convert(ce.type);ie.setTexture2D(ce,0),ee.pixelStorei(ee.UNPACK_FLIP_Y_WEBGL,ce.flipY),ee.pixelStorei(ee.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),ee.pixelStorei(ee.UNPACK_ALIGNMENT,ce.unpackAlignment),te.isDataTexture?ee.texSubImage2D(ee.TEXTURE_2D,ye,L.x,L.y,ue,be,Be,Xe,te.image.data):te.isCompressedTexture?ee.compressedTexSubImage2D(ee.TEXTURE_2D,ye,L.x,L.y,te.mipmaps[0].width,te.mipmaps[0].height,Be,te.mipmaps[0].data):ee.texSubImage2D(ee.TEXTURE_2D,ye,L.x,L.y,Be,Xe,te.image),ye===0&&ce.generateMipmaps&&ee.generateMipmap(ee.TEXTURE_2D),S.unbindTexture()},this.copyTextureToTexture3D=function(L,te,ce,ye,ue=0){if(v.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let be=L.max.x-L.min.x+1,Be=L.max.y-L.min.y+1,Xe=L.max.z-L.min.z+1,Ze=we.convert(ye.format),Ke=we.convert(ye.type),Qe;if(ye.isData3DTexture)ie.setTexture3D(ye,0),Qe=ee.TEXTURE_3D;else{if(!ye.isDataArrayTexture&&!ye.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");ie.setTexture2DArray(ye,0),Qe=ee.TEXTURE_2D_ARRAY}ee.pixelStorei(ee.UNPACK_FLIP_Y_WEBGL,ye.flipY),ee.pixelStorei(ee.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ye.premultiplyAlpha),ee.pixelStorei(ee.UNPACK_ALIGNMENT,ye.unpackAlignment);let et=ee.getParameter(ee.UNPACK_ROW_LENGTH),mt=ee.getParameter(ee.UNPACK_IMAGE_HEIGHT),yn=ee.getParameter(ee.UNPACK_SKIP_PIXELS),Bn=ee.getParameter(ee.UNPACK_SKIP_ROWS),fi=ee.getParameter(ee.UNPACK_SKIP_IMAGES),ft=ce.isCompressedTexture?ce.mipmaps[ue]:ce.image;ee.pixelStorei(ee.UNPACK_ROW_LENGTH,ft.width),ee.pixelStorei(ee.UNPACK_IMAGE_HEIGHT,ft.height),ee.pixelStorei(ee.UNPACK_SKIP_PIXELS,L.min.x),ee.pixelStorei(ee.UNPACK_SKIP_ROWS,L.min.y),ee.pixelStorei(ee.UNPACK_SKIP_IMAGES,L.min.z),ce.isDataTexture||ce.isData3DTexture?ee.texSubImage3D(Qe,ue,te.x,te.y,te.z,be,Be,Xe,Ze,Ke,ft.data):ce.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ee.compressedTexSubImage3D(Qe,ue,te.x,te.y,te.z,be,Be,Xe,Ze,ft.data)):ee.texSubImage3D(Qe,ue,te.x,te.y,te.z,be,Be,Xe,Ze,Ke,ft),ee.pixelStorei(ee.UNPACK_ROW_LENGTH,et),ee.pixelStorei(ee.UNPACK_IMAGE_HEIGHT,mt),ee.pixelStorei(ee.UNPACK_SKIP_PIXELS,yn),ee.pixelStorei(ee.UNPACK_SKIP_ROWS,Bn),ee.pixelStorei(ee.UNPACK_SKIP_IMAGES,fi),ue===0&&ye.generateMipmaps&&ee.generateMipmap(Qe),S.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?ie.setTextureCube(L,0):L.isData3DTexture?ie.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ie.setTexture2DArray(L,0):ie.setTexture2D(L,0),S.unbindTexture()},this.resetState=function(){M=0,x=0,b=null,S.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ds}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Nl?"display-p3":"srgb",t.unpackColorSpace=lt.workingColorSpace===La?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===bt?Ci:kh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ci?bt:jn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Qo=class extends Xs{};Qo.prototype.isWebGL1Renderer=!0;var ha=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ua=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},el=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=No,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yt=new C,da=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=In(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=In(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=In(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=In(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array),r=ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Rt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},js=class extends wn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ts,Ls=new C,ns=new C,is=new C,ss=new fe,Is=new fe,Yh=new Ye,Ir=new C,Ds=new C,Dr=new C,lh=new fe,Eo=new fe,ch=new fe,pa=class extends Ot{constructor(e=new js){if(super(),this.isSprite=!0,this.type="Sprite",ts===void 0){ts=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new el(t,5);ts.setIndex([0,1,2,0,2,3]),ts.setAttribute("position",new da(n,3,0,!1)),ts.setAttribute("uv",new da(n,2,3,!1))}this.geometry=ts,this.material=e,this.center=new fe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ns.setFromMatrixScale(this.matrixWorld),Yh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),is.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-is.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Ur(Ir.set(-.5,-.5,0),is,a,ns,i,r),Ur(Ds.set(.5,-.5,0),is,a,ns,i,r),Ur(Dr.set(.5,.5,0),is,a,ns,i,r),lh.set(0,0),Eo.set(1,0),ch.set(1,1);let o=e.ray.intersectTriangle(Ir,Ds,Dr,!1,Ls);if(o===null&&(Ur(Ds.set(-.5,.5,0),is,a,ns,i,r),Eo.set(0,1),o=e.ray.intersectTriangle(Ir,Dr,Ds,!1,Ls),o===null))return;let l=e.ray.origin.distanceTo(Ls);l<e.near||l>e.far||t.push({distance:l,point:Ls.clone(),uv:ai.getInterpolation(Ls,Ir,Ds,Dr,lh,Eo,ch,new fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ur(s,e,t,n,i,r){ss.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Is.x=r*ss.x-i*ss.y,Is.y=i*ss.x+r*ss.y):Is.copy(ss),s.copy(e),s.x+=Is.x,s.y+=Is.y,s.applyMatrix4(Yh)}var im=new C,sm=new C;var rm=new C,am=new ht,om=new ht,lm=new C,cm=new Ye,hm=new C,um=new Hn,dm=new Ye,pm=new qn;var ma=class extends ln{constructor(e=null,t=1,n=1,i,r,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mm=new Ye,fm=new Ye;var gm=new Ye,ym=new Ye;var vm=new Nn,_m=new Ye,xm=new A,Em=new Hn;var tl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let r=n[this.index];i.push(r),this.index++,r.start=e.start,r.count=e.count,r.z=t}reset(){this.list.length=0,this.index=0}};var Mm=new Ye,bm=new Ye,wm=new Ye,Sm=new Ye,Tm=new ms,Rm=new Nn,Am=new Hn,Cm=new C,Pm=new tl,Lm=new A;var fa=class extends wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hh=new C,uh=new C,dh=new Ye,Mo=new qn,Nr=new Hn,nl=class extends Ot{constructor(e=new at,t=new fa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)hh.fromBufferAttribute(t,i-1),uh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=hh.distanceTo(uh);e.setAttribute("lineDistance",new Oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(i),Nr.radius+=r,e.ray.intersectsSphere(Nr)===!1)return;dh.copy(i).invert(),Mo.copy(e.ray).applyMatrix4(dh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new C,h=new C,u=new C,d=new C,p=this.isLineSegments?2:1,f=n.index,g=n.attributes.position;if(f!==null)for(let m=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count)-1;m<_;m+=p){let y=f.getX(m),v=f.getX(m+1);if(c.fromBufferAttribute(g,y),h.fromBufferAttribute(g,v),Mo.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let E=e.ray.origin.distanceTo(d);E<e.near||E>e.far||t.push({distance:E,point:u.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}else for(let m=Math.max(0,a.start),_=Math.min(g.count,a.start+a.count)-1;m<_;m+=p){if(c.fromBufferAttribute(g,m),h.fromBufferAttribute(g,m+1),Mo.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let y=e.ray.origin.distanceTo(d);y<e.near||y>e.far||t.push({distance:y,point:u.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}},ph=new C,mh=new C,il=class extends nl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)ph.fromBufferAttribute(t,i),mh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ph.distanceTo(mh);e.setAttribute("lineDistance",new Oe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ui=class extends wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fh=new Ye,sl=new qn,Hr=new Hn,Or=new C,Pi=class extends Ot{constructor(e=new at,t=new ui){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(i),Hr.radius+=r,e.ray.intersectsSphere(Hr)===!1)return;fh.copy(i).invert(),sl.copy(e.ray).applyMatrix4(fh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++){let p=c.getX(u);Or.fromBufferAttribute(h,p),gh(Or,p,l,i,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)Or.fromBufferAttribute(h,u),gh(Or,u,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function gh(s,e,t,n,i,r,a){let o=sl.distanceSqToPoint(s);if(o<t){let l=new C;sl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Li=class extends ln{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,a;a=t||e*n[r-1];let o,l=0,c=r-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(r-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new fe:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new C,i=[],r=[],a=[],o=new C,l=new Ye;for(let p=0;p<=e;p++){let f=p/e;i[p]=this.getTangentAt(f,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Tt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(Tt(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),a[f].crossVectors(i[f],r[f])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},$s=class extends mn{constructor(e=0,t=0,n=1,i=1,r=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new fe,i=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=a?0:i),this.aClockwise!==!0||a||(r===i?r=-i:r-=i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rl=class extends $s{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ol(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(r){let a=r*r;return s+e*r+t*a+n*(a*r)}}}var Br=new C,bo=new Ol,wo=new Ol,So=new Ol,al=class extends mn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?o=i[(c-1)%r]:(Br.subVectors(i[0],i[1]).add(i[0]),o=Br);let u=i[c%r],d=i[(c+1)%r];if(this.closed||c+2<r?l=i[(c+2)%r]:(Br.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=Br),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),bo.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,g,m),wo.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,g,m),So.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,g,m)}else this.curveType==="catmullrom"&&(bo.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),wo.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),So.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(bo.calc(h),wo.calc(h),So.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yh(s,e,t,n,i){let r=.5*(n-e),a=.5*(i-t),o=s*s;return(2*t-2*n+r+a)*(s*o)+(-3*t+3*n-2*r-a)*o+r*s+t}function Bs(s,e,t,n){return(function(i,r){let a=1-i;return a*a*r})(s,e)+(function(i,r){return 2*(1-i)*i*r})(s,t)+(function(i,r){return i*i*r})(s,n)}function ks(s,e,t,n,i){return(function(r,a){let o=1-r;return o*o*o*a})(s,e)+(function(r,a){let o=1-r;return 3*o*o*r*a})(s,t)+(function(r,a){return 3*(1-r)*r*r*a})(s,n)+(function(r,a){return r*r*r*a})(s,i)}var ga=class extends mn{constructor(e=new fe,t=new fe,n=new fe,i=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new fe){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ks(e,i.x,r.x,a.x,o.x),ks(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ol=class extends mn{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ks(e,i.x,r.x,a.x,o.x),ks(e,i.y,r.y,a.y,o.y),ks(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends mn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends mn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends mn{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Bs(e,i.x,r.x,a.x),Bs(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends mn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Bs(e,i.x,r.x,a.x),Bs(e,i.y,r.y,a.y),Bs(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(yh(o,l.x,c.x,h.x,u.x),yh(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new fe().fromArray(i))}return this}},Ea=Object.freeze({__proto__:null,ArcCurve:rl,CatmullRomCurve3:al,CubicBezierCurve:ga,CubicBezierCurve3:ol,EllipseCurve:$s,LineCurve:ya,LineCurve3:ll,QuadraticBezierCurve:va,QuadraticBezierCurve3:_a,SplineCurve:xa}),cl=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ea[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ea[i.type]().fromJSON(i))}return this}},qs=class extends cl{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ya(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new va(this.currentPoint.clone(),new fe(e,t),new fe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new ga(this.currentPoint.clone(),new fe(e,t),new fe(n,i),new fe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new $s(e,t,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ma=class s extends at{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Tt(i,0,2*Math.PI);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new C,d=new fe,p=new C,f=new C,g=new C,m=0,_=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,p.x=1*_,p.y=-m,p.z=0*_,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,p.x=1*_,p.y=-m,p.z=0*_,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(f)}for(let y=0;y<=t;y++){let v=n+y*h*i,E=Math.sin(v),M=Math.cos(v);for(let x=0;x<=e.length-1;x++){u.x=e[x].x*E,u.y=e[x].y,u.z=e[x].x*M,a.push(u.x,u.y,u.z),d.x=y/t,d.y=x/(e.length-1),o.push(d.x,d.y);let b=l[3*x+0]*E,T=l[3*x+1],I=l[3*x+0]*M;c.push(b,T,I)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let E=v+y*e.length,M=E,x=E+e.length,b=E+e.length+1,T=E+1;r.push(M,x,T),r.push(b,T,x)}this.setIndex(r),this.setAttribute("position",new Oe(a,3)),this.setAttribute("uv",new Oe(o,2)),this.setAttribute("normal",new Oe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Ys=class s extends Ma{constructor(e=1,t=1,n=4,i=8){let r=new qs;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,.5*Math.PI),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},fs=class s extends at{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new C,h=new fe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(o,3)),this.setAttribute("uv",new Oe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Te=class s extends at{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,g=[],m=n/2,_=0;function y(v){let E=f,M=new fe,x=new C,b=0,T=v===!0?e:t,I=v===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,m*I,0),d.push(0,I,0),p.push(.5,.5),f++;let U=f;for(let z=0;z<=i;z++){let P=z/i*l+o,N=Math.cos(P),H=Math.sin(P);x.x=T*H,x.y=m*I,x.z=T*N,u.push(x.x,x.y,x.z),d.push(0,I,0),M.x=.5*N+.5,M.y=.5*H*I+.5,p.push(M.x,M.y),f++}for(let z=0;z<i;z++){let P=E+z,N=U+z;v===!0?h.push(N,N+1,P):h.push(N+1,N,P),b+=3}c.addGroup(_,b,v===!0?1:2),_+=b}(function(){let v=new C,E=new C,M=0,x=(t-e)/n;for(let b=0;b<=r;b++){let T=[],I=b/r,U=I*(t-e)+e;for(let z=0;z<=i;z++){let P=z/i,N=P*l+o,H=Math.sin(N),Y=Math.cos(N);E.x=U*H,E.y=-I*n+m,E.z=U*Y,u.push(E.x,E.y,E.z),v.set(H,x,Y).normalize(),d.push(v.x,v.y,v.z),p.push(P,1-I),T.push(f++)}g.push(T)}for(let b=0;b<i;b++)for(let T=0;T<r;T++){let I=g[T][b],U=g[T+1][b],z=g[T+1][b+1],P=g[T][b+1];h.push(I,U,P),h.push(U,z,P),M+=6}c.addGroup(_,M,0),_+=M})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yt=class s extends Te{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ii=class s extends at{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];function o(d,p,f,g){let m=g+1,_=[];for(let y=0;y<=m;y++){_[y]=[];let v=d.clone().lerp(f,y/m),E=p.clone().lerp(f,y/m),M=m-y;for(let x=0;x<=M;x++)_[y][x]=x===0&&y===m?v:v.clone().lerp(E,x/M)}for(let y=0;y<m;y++)for(let v=0;v<2*(m-y)-1;v++){let E=Math.floor(v/2);v%2==0?(l(_[y][E+1]),l(_[y+1][E]),l(_[y][E])):(l(_[y][E+1]),l(_[y+1][E+1]),l(_[y+1][E]))}}function l(d){r.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,g){g<0&&d.x===1&&(a[p]=d.x-1),f.x===0&&f.z===0&&(a[p]=g/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new C,f=new C,g=new C;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],g),o(p,f,g,d)})(i),(function(d){let p=new C;for(let f=0;f<r.length;f+=3)p.x=r[f+0],p.y=r[f+1],p.z=r[f+2],p.normalize().multiplyScalar(d),r[f+0]=p.x,r[f+1]=p.y,r[f+2]=p.z})(n),(function(){let d=new C;for(let f=0;f<r.length;f+=3){d.x=r[f+0],d.y=r[f+1],d.z=r[f+2];let g=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(g,1-m)}var p;(function(){let f=new C,g=new C,m=new C,_=new C,y=new fe,v=new fe,E=new fe;for(let M=0,x=0;M<r.length;M+=9,x+=6){f.set(r[M+0],r[M+1],r[M+2]),g.set(r[M+3],r[M+4],r[M+5]),m.set(r[M+6],r[M+7],r[M+8]),y.set(a[x+0],a[x+1]),v.set(a[x+2],a[x+3]),E.set(a[x+4],a[x+5]),_.copy(f).add(g).add(m).divideScalar(3);let b=u(_);h(y,x+0,f,b),h(v,x+2,g,b),h(E,x+4,m,b)}})(),(function(){for(let f=0;f<a.length;f+=6){let g=a[f+0],m=a[f+2],_=a[f+4],y=Math.max(g,m,_),v=Math.min(g,m,_);y>.9&&v<.1&&(g<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),_<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(r.slice(),3)),this.setAttribute("uv",new Oe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},wt=class s extends Ii{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},kr=new C,Gr=new C,To=new C,Fr=new ai,hl=class extends at{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(as*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:g,b:m,c:_}=Fr;if(g.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),_.fromBufferAttribute(o,c[2]),Fr.getNormal(To),u[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let v=(y+1)%3,E=u[y],M=u[v],x=Fr[h[y]],b=Fr[h[v]],T=`${E}_${M}`,I=`${M}_${E}`;I in d&&d[I]?(To.dot(d[I].normal)<=r&&(p.push(x.x,x.y,x.z),p.push(b.x,b.y,b.z)),d[I]=null):T in d||(d[T]={index0:c[y],index1:c[v],normal:To.clone()})}}for(let f in d)if(d[f]){let{index0:g,index1:m}=d[f];kr.fromBufferAttribute(o,g),Gr.fromBufferAttribute(o,m),p.push(kr.x,kr.y,kr.z),p.push(Gr.x,Gr.y,Gr.z)}this.setAttribute("position",new Oe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Zn=class extends qs{constructor(e){super(e),this.uuid=Dn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new qs().fromJSON(i))}return this}},vp=function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=vh(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,p;if(n&&(r=(function(f,g,m,_){let y=[],v,E,M,x,b;for(v=0,E=g.length;v<E;v++)M=g[v]*_,x=v<E-1?g[v+1]*_:f.length,b=vh(f,M,x,_,!1),b===b.next&&(b.steiner=!0),y.push(Tp(b));for(y.sort(bp),v=0;v<y.length;v++)m=wp(y[v],m);return m})(s,e,r,t)),s.length>80*t){o=c=s[0],l=h=s[1];for(let f=t;f<i;f+=t)u=s[f],d=s[f+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Zs(r,a,t,o,l,p,0),a};function vh(s,e,t,n,i){let r,a;if(i===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(s,e,t,n)>0)for(r=e;r<t;r+=n)a=_h(r,s[r],s[r+1],a);else for(r=t-n;r>=e;r-=n)a=_h(r,s[r],s[r+1],a);return a&&Da(a,a.next)&&(Ks(a),a=a.next),a}function Di(s,e){if(!s)return s;e||(e=s);let t,n=s;do if(t=!1,n.steiner||!Da(n,n.next)&&gt(n.prev,n,n.next)!==0)n=n.next;else{if(Ks(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Zs(s,e,t,n,i,r,a){if(!s)return;!a&&r&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=ul(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(g){let m,_,y,v,E,M,x,b,T=1;do{for(_=g,g=null,E=null,M=0;_;){for(M++,y=_,x=0,m=0;m<T&&(x++,y=y.nextZ,y);m++);for(b=T;x>0||b>0&&y;)x!==0&&(b===0||!y||_.z<=y.z)?(v=_,_=_.nextZ,x--):(v=y,y=y.nextZ,b--),E?E.nextZ=v:g=v,v.prevZ=E,E=v;_=y}E.nextZ=null,T*=2}while(M>1)})(f)})(s,n,i,r);let o,l,c=s;for(;s.prev!==s.next;)if(o=s.prev,l=s.next,r?xp(s,n,i,r):_p(s))e.push(o.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Ks(s),s=l.next,c=l.next;else if((s=l)===c){a?a===1?Zs(s=Ep(Di(s),e,t),e,t,n,i,r,2):a===2&&Mp(s,e,t,n,i,r):Zs(Di(s),e,t,n,i,r,1);break}}function _p(s){let e=s.prev,t=s,n=s.next;if(gt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=i>r?i>a?i:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&rs(i,o,r,l,a,c,f.x,f.y)&&gt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function xp(s,e,t,n){let i=s.prev,r=s,a=s.next;if(gt(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,g=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,_=ul(p,f,e,t,n),y=ul(g,m,e,t,n),v=s.prevZ,E=s.nextZ;for(;v&&v.z>=_&&E&&E.z<=y;){if(v.x>=p&&v.x<=g&&v.y>=f&&v.y<=m&&v!==i&&v!==a&&rs(o,h,l,u,c,d,v.x,v.y)&&gt(v.prev,v,v.next)>=0||(v=v.prevZ,E.x>=p&&E.x<=g&&E.y>=f&&E.y<=m&&E!==i&&E!==a&&rs(o,h,l,u,c,d,E.x,E.y)&&gt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;v&&v.z>=_;){if(v.x>=p&&v.x<=g&&v.y>=f&&v.y<=m&&v!==i&&v!==a&&rs(o,h,l,u,c,d,v.x,v.y)&&gt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;E&&E.z<=y;){if(E.x>=p&&E.x<=g&&E.y>=f&&E.y<=m&&E!==i&&E!==a&&rs(o,h,l,u,c,d,E.x,E.y)&&gt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Ep(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!Da(i,r)&&Zh(i,n,n.next,r)&&Js(i,r)&&Js(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ks(n),Ks(n.next),n=s=r),n=n.next}while(n!==s);return Di(n)}function Mp(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Rp(a,o)){let l=Jh(a,o);return a=Di(a,a.next),l=Di(l,l.next),Zs(a,e,t,n,i,r,0),void Zs(l,e,t,n,i,r,0)}o=o.next}a=a.next}while(a!==s)}function bp(s,e){return s.x-e.x}function wp(s,e){let t=(function(i,r){let a,o=r,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==r);if(!a)return null;let u=a,d=a.x,p=a.y,f,g=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&rs(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),Js(o,i)&&(f<g||f===g&&(o.x>a.x||o.x===a.x&&Sp(a,o)))&&(a=o,g=f)),o=o.next;while(o!==u);return a})(s,e);if(!t)return e;let n=Jh(t,s);return Di(n,n.next),Di(t,t.next)}function Sp(s,e){return gt(s.prev,s,e.prev)<0&&gt(e.next,s,s.next)<0}function ul(s,e,t,n,i){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-t)*i|0)|s<<8))|s<<4))|s<<2))|s<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Tp(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function rs(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Rp(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Zh(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(s,e)&&(Js(s,e)&&Js(e,s)&&(function(t,n){let i=t,r=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==t);return r})(s,e)&&(gt(s.prev,s,e.prev)||gt(s,e.prev,e))||Da(s,e)&&gt(s.prev,s,s.next)>0&&gt(e.prev,e,e.next)>0)}function gt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Da(s,e){return s.x===e.x&&s.y===e.y}function Zh(s,e,t,n){let i=Vr(gt(s,e,t)),r=Vr(gt(s,e,n)),a=Vr(gt(t,n,s)),o=Vr(gt(t,n,e));return i!==r&&a!==o||!(i!==0||!zr(s,t,e))||!(r!==0||!zr(s,n,e))||!(a!==0||!zr(t,s,n))||!(o!==0||!zr(t,e,n))}function zr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Vr(s){return s>0?1:s<0?-1:0}function Js(s,e){return gt(s.prev,s,s.next)<0?gt(s,e,s.next)>=0&&gt(s,s.prev,e)>=0:gt(s,e,s.prev)<0||gt(s,s.next,e)<0}function Jh(s,e){let t=new dl(s.i,s.x,s.y),n=new dl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _h(s,e,t,n){let i=new dl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ks(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function dl(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var li=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return .5*n}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];xh(e),Eh(n,e);let a=e.length;t.forEach(xh);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Eh(n,t[l]);let o=vp(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function xh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Eh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var di=class s extends at{constructor(e=new Zn([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Ap,v,E,M,x,b,T=!1;_&&(v=_.getSpacedPoints(h),T=!0,d=!1,E=_.computeFrenetFrames(h,!1),M=new C,x=new C,b=new C),d||(m=0,p=0,f=0,g=0);let I=o.extractPoints(c),U=I.shape,z=I.holes;if(!li.isClockWise(U)){U=U.reverse();for(let W=0,j=z.length;W<j;W++){let K=z[W];li.isClockWise(K)&&(z[W]=K.reverse())}}let P=li.triangulateShape(U,z),N=U;for(let W=0,j=z.length;W<j;W++){let K=z[W];U=U.concat(K)}function H(W,j,K){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(j,K)}let Y=U.length,oe=P.length;function q(W,j,K){let he,Q,S,le=W.x-j.x,J=W.y-j.y,ie=K.x-W.x,ge=K.y-W.y,xe=le*le+J*J,Ee=le*ge-J*ie;if(Math.abs(Ee)>Number.EPSILON){let Se=Math.sqrt(xe),He=Math.sqrt(ie*ie+ge*ge),Re=j.x-J/Se,Ae=j.y+le/Se,ke=((K.x-ge/He-Re)*ge-(K.y+ie/He-Ae)*ie)/(le*ge-J*ie);he=Re+le*ke-W.x,Q=Ae+J*ke-W.y;let ct=he*he+Q*Q;if(ct<=2)return new fe(he,Q);S=Math.sqrt(ct/2)}else{let Se=!1;le>Number.EPSILON?ie>Number.EPSILON&&(Se=!0):le<-Number.EPSILON?ie<-Number.EPSILON&&(Se=!0):Math.sign(J)===Math.sign(ge)&&(Se=!0),Se?(he=-J,Q=le,S=Math.sqrt(xe)):(he=le,Q=J,S=Math.sqrt(xe/2))}return new fe(he/S,Q/S)}let B=[];for(let W=0,j=N.length,K=j-1,he=W+1;W<j;W++,K++,he++)K===j&&(K=0),he===j&&(he=0),B[W]=q(N[W],N[K],N[he]);let k=[],F,Z=B.concat();for(let W=0,j=z.length;W<j;W++){let K=z[W];F=[];for(let he=0,Q=K.length,S=Q-1,le=he+1;he<Q;he++,S++,le++)S===Q&&(S=0),le===Q&&(le=0),F[he]=q(K[he],K[S],K[le]);k.push(F),Z=Z.concat(F)}for(let W=0;W<m;W++){let j=W/m,K=p*Math.cos(j*Math.PI/2),he=f*Math.sin(j*Math.PI/2)+g;for(let Q=0,S=N.length;Q<S;Q++){let le=H(N[Q],B[Q],he);R(le.x,le.y,-K)}for(let Q=0,S=z.length;Q<S;Q++){let le=z[Q];F=k[Q];for(let J=0,ie=le.length;J<ie;J++){let ge=H(le[J],F[J],he);R(ge.x,ge.y,-K)}}}let ve=f+g;for(let W=0;W<Y;W++){let j=d?H(U[W],Z[W],ve):U[W];T?(x.copy(E.normals[0]).multiplyScalar(j.x),M.copy(E.binormals[0]).multiplyScalar(j.y),b.copy(v[0]).add(x).add(M),R(b.x,b.y,b.z)):R(j.x,j.y,0)}for(let W=1;W<=h;W++)for(let j=0;j<Y;j++){let K=d?H(U[j],Z[j],ve):U[j];T?(x.copy(E.normals[W]).multiplyScalar(K.x),M.copy(E.binormals[W]).multiplyScalar(K.y),b.copy(v[W]).add(x).add(M),R(b.x,b.y,b.z)):R(K.x,K.y,u/h*W)}for(let W=m-1;W>=0;W--){let j=W/m,K=p*Math.cos(j*Math.PI/2),he=f*Math.sin(j*Math.PI/2)+g;for(let Q=0,S=N.length;Q<S;Q++){let le=H(N[Q],B[Q],he);R(le.x,le.y,u+K)}for(let Q=0,S=z.length;Q<S;Q++){let le=z[Q];F=k[Q];for(let J=0,ie=le.length;J<ie;J++){let ge=H(le[J],F[J],he);T?R(ge.x,ge.y+v[h-1].y,v[h-1].x+K):R(ge.x,ge.y,u+K)}}}function w(W,j){let K=W.length;for(;--K>=0;){let he=K,Q=K-1;Q<0&&(Q=W.length-1);for(let S=0,le=h+2*m;S<le;S++){let J=Y*S,ie=Y*(S+1);ne(j+he+J,j+Q+J,j+Q+ie,j+he+ie)}}}function R(W,j,K){l.push(W),l.push(j),l.push(K)}function X(W,j,K){O(W),O(j),O(K);let he=i.length/3,Q=y.generateTopUV(n,i,he-3,he-2,he-1);se(Q[0]),se(Q[1]),se(Q[2])}function ne(W,j,K,he){O(W),O(j),O(he),O(j),O(K),O(he);let Q=i.length/3,S=y.generateSideWallUV(n,i,Q-6,Q-3,Q-2,Q-1);se(S[0]),se(S[1]),se(S[3]),se(S[1]),se(S[2]),se(S[3])}function O(W){i.push(l[3*W+0]),i.push(l[3*W+1]),i.push(l[3*W+2])}function se(W){r.push(W.x),r.push(W.y)}(function(){let W=i.length/3;if(d){let j=0,K=Y*j;for(let he=0;he<oe;he++){let Q=P[he];X(Q[2]+K,Q[1]+K,Q[0]+K)}j=h+2*m,K=Y*j;for(let he=0;he<oe;he++){let Q=P[he];X(Q[0]+K,Q[1]+K,Q[2]+K)}}else{for(let j=0;j<oe;j++){let K=P[j];X(K[2],K[1],K[0])}for(let j=0;j<oe;j++){let K=P[j];X(K[0]+Y*h,K[1]+Y*h,K[2]+Y*h)}}n.addGroup(W,i.length/3-W,0)})(),(function(){let W=i.length/3,j=0;w(N,j),j+=N.length;for(let K=0,he=z.length;K<he;K++){let Q=z[K];w(Q,j),j+=Q.length}n.addGroup(W,i.length/3-W,1)})()}this.setAttribute("position",new Oe(i,3)),this.setAttribute("uv",new Oe(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let o=t[r];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ea[i.type]().fromJSON(i)),new s(n,e.options)}},Ap={generateTopUV:function(s,e,t,n,i){let r=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new fe(r,a),new fe(o,l),new fe(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],f=e[3*i+2],g=e[3*r],m=e[3*r+1],_=e[3*r+2];return Math.abs(o-h)<Math.abs(a-c)?[new fe(a,1-l),new fe(c,1-u),new fe(d,1-f),new fe(g,1-_)]:[new fe(o,1-l),new fe(h,1-u),new fe(p,1-f),new fe(m,1-_)]}},gs=class s extends Ii{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ut=class s extends Ii{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},pl=class s extends at{constructor(e=.5,t=1,n=32,i=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new C,f=new fe;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let _=r+m/n*a;p.x=u*Math.cos(_),p.y=u*Math.sin(_),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let g=0;g<i;g++){let m=g*(n+1);for(let _=0;_<n;_++){let y=_+m,v=y,E=y+n+1,M=y+n+2,x=y+1;o.push(v,E,x),o.push(E,M,x)}}this.setIndex(o),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ml=class s extends at{constructor(e=new Zn([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;li.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,_=f.length;m<_;m++){let y=f[m];li.isClockWise(y)===!0&&(f[m]=y.reverse())}let g=li.triangulateShape(p,f);for(let m=0,_=f.length;m<_;m++){let y=f[m];p=p.concat(y)}for(let m=0,_=p.length;m<_;m++){let y=p[m];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,_=g.length;m<_;m++){let y=g[m],v=y[0]+u,E=y[1]+u,M=y[2]+u;n.push(v,E,M),l+=3}}this.setIndex(n),this.setAttribute("position",new Oe(i,3)),this.setAttribute("normal",new Oe(r,3)),this.setAttribute("uv",new Oe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}},vt=class s extends at{constructor(e=1,t=32,n=16,i=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,p=[],f=[],g=[],m=[];for(let _=0;_<=n;_++){let y=[],v=_/n,E=0;_===0&&a===0?E=.5/t:_===n&&l===Math.PI&&(E=-.5/t);for(let M=0;M<=t;M++){let x=M/t;u.x=-e*Math.cos(i+x*r)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(i+x*r)*Math.sin(a+v*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(x+E,1-v),y.push(c++)}h.push(y)}for(let _=0;_<n;_++)for(let y=0;y<t;y++){let v=h[_][y+1],E=h[_][y],M=h[_+1][y],x=h[_+1][y+1];(_!==0||a>0)&&p.push(v,E,x),(_!==n-1||l<Math.PI)&&p.push(E,M,x)}this.setIndex(p),this.setAttribute("position",new Oe(f,3)),this.setAttribute("normal",new Oe(g,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},fl=class s extends Ii{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Sn=class s extends at{constructor(e=1,t=.4,n=12,i=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new C,u=new C,d=new C;for(let p=0;p<=n;p++)for(let f=0;f<=i;f++){let g=f/i*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=i;f++){let g=(i+1)*p+f-1,m=(i+1)*(p-1)+f-1,_=(i+1)*(p-1)+f,y=(i+1)*p+f;a.push(g,m,y),a.push(m,_,y)}this.setIndex(a),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},gl=class s extends at{constructor(e=1,t=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new C,d=new C,p=new C,f=new C,g=new C,m=new C,_=new C;for(let v=0;v<=n;++v){let E=v/n*r*Math.PI*2;y(E,r,a,e,p),y(E+.01,r,a,e,f),m.subVectors(f,p),_.addVectors(f,p),g.crossVectors(m,_),_.crossVectors(g,m),g.normalize(),_.normalize();for(let M=0;M<=i;++M){let x=M/i*Math.PI*2,b=-t*Math.cos(x),T=t*Math.sin(x);u.x=p.x+(b*_.x+T*g.x),u.y=p.y+(b*_.y+T*g.y),u.z=p.z+(b*_.z+T*g.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(v/n),h.push(M/i)}}for(let v=1;v<=n;v++)for(let E=1;E<=i;E++){let M=(i+1)*(v-1)+(E-1),x=(i+1)*v+(E-1),b=(i+1)*v+E,T=(i+1)*(v-1)+E;o.push(M,x,T),o.push(x,b,T)}function y(v,E,M,x,b){let T=Math.cos(v),I=Math.sin(v),U=M/E*v,z=Math.cos(U);b.x=x*(2+z)*.5*T,b.y=x*(2+z)*I*.5,b.z=x*Math.sin(U)*.5}this.setIndex(o),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},yl=class s extends at{constructor(e=new _a(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new fe,h=new C,u=[],d=[],p=[],f=[];function g(m){h=e.getPointAt(m/t,h);let _=a.normals[m],y=a.binormals[m];for(let v=0;v<=i;v++){let E=v/i*Math.PI*2,M=Math.sin(E),x=-Math.cos(E);l.x=x*_.x+M*y.x,l.y=x*_.y+M*y.y,l.z=x*_.z+M*y.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)g(m);g(r===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let _=0;_<=i;_++)c.x=m/t,c.y=_/i,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let _=1;_<=i;_++){let y=(i+1)*(m-1)+(_-1),v=(i+1)*m+(_-1),E=(i+1)*m+_,M=(i+1)*(m-1)+_;f.push(y,v,M),f.push(v,E,M)}})()})(),this.setIndex(f),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Ea[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},vl=class extends at{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new C,r=new C;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),_=o.getX(p+(g+1)%3);i.fromBufferAttribute(a,m),r.fromBufferAttribute(a,_),Mh(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Mh(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Oe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Mh(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Im=Object.freeze({__proto__:null,BoxGeometry:ae,CapsuleGeometry:Ys,CircleGeometry:fs,ConeGeometry:yt,CylinderGeometry:Te,DodecahedronGeometry:wt,EdgesGeometry:hl,ExtrudeGeometry:di,IcosahedronGeometry:gs,LatheGeometry:Ma,OctahedronGeometry:Ut,PlaneGeometry:tn,PolyhedronGeometry:Ii,RingGeometry:pl,ShapeGeometry:ml,SphereGeometry:vt,TetrahedronGeometry:fl,TorusGeometry:Sn,TorusKnotGeometry:gl,TubeGeometry:yl,WireframeGeometry:vl});var $t=class extends wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ba=class extends $t{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wa=class extends wn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ce(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function Wr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Cp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var ys=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=r)break t;{let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_l=class extends ys{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xc,endingEnd:xc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ec:r=e,o=2*t-n;break;case Mc:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ec:a=e,l=2*n-t;break;case Mc:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(i-t),g=f*f,m=g*f,_=-d*m+2*d*g-d*f,y=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*f+1,v=(-1-p)*m+(1.5+p)*g+.5*f,E=p*m-p*g;for(let M=0;M!==o;++M)r[M]=_*a[h+M]+y*a[c+M]+v*a[l+M]+E*a[u+M];return r}},xl=class extends ys{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},El=class extends ys{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},bn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wr(t,this.TimeBufferType),this.values=Wr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wr(e.times,Array),values:Wr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _l(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case $r:t=this.InterpolantFactoryMethodLinear;break;case Ja:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return $r;case this.InterpolantFactoryMethodSmooth:return Ja}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Cp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ja,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};bn.prototype.TimeBufferType=Float32Array,bn.prototype.ValueBufferType=Float32Array,bn.prototype.DefaultInterpolation=$r;var wi=class extends bn{};wi.prototype.ValueTypeName="bool",wi.prototype.ValueBufferType=Array,wi.prototype.DefaultInterpolation=jr,wi.prototype.InterpolantFactoryMethodLinear=void 0,wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends bn{};Ml.prototype.ValueTypeName="color";var bl=class extends bn{};bl.prototype.ValueTypeName="number";var wl=class extends ys{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Gs=class extends bn{InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}};Gs.prototype.ValueTypeName="quaternion",Gs.prototype.DefaultInterpolation=$r,Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends bn{};Si.prototype.ValueTypeName="string",Si.prototype.ValueBufferType=Array,Si.prototype.DefaultInterpolation=jr,Si.prototype.InterpolantFactoryMethodLinear=void 0,Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends bn{};Sl.prototype.ValueTypeName="vector";var Tl=class{constructor(e,t,n){let i=this,r,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},Pp=new Tl,Rl=class{constructor(e){this.manager=e!==void 0?e:Pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,r){n.load(e,i,t,r)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qs=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Sa=class extends Qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ro=new Ye,bh=new C,wh=new C,Ta=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bh.setFromMatrixPosition(e.matrixWorld),t.position.copy(bh),wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wh),t.updateMatrixWorld(),Ro.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ro),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ro)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Sh=new Ye,Us=new C,Ao=new C,Al=class extends Ta{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Us.setFromMatrixPosition(e.matrixWorld),n.position.copy(Us),Ao.copy(n.position),Ao.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ao),n.updateMatrixWorld(),i.makeTranslation(-Us.x,-Us.y,-Us.z),Sh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sh)}},Ra=class extends Qs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Al}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Cl=class extends Ta{constructor(){super(new oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Aa=class extends Qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Cl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Dm=new Ye,Um=new Ye,Nm=new Ye;var Ca=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Th(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Th();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Th(){return(typeof performance>"u"?Date:performance).now()}var Hm=new C,Om=new cn,Bm=new C,km=new C;var Gm=new C,Fm=new cn,zm=new C,Vm=new C;var Bl="\\[\\]\\.:\\/",Lp=new RegExp("["+Bl+"]","g"),Co="[^"+Bl+"]",Ip="[^"+Bl.replace("\\.","")+"]",Dp=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Co)+/(WCOD+)?/.source.replace("WCOD",Ip)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Co)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Co)+"$"),Up=["material","materials","bones","map"],dt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lp,"")}static parseTrackName(e){let t=Dp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Up.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=class{constructor(s,e,t){let n=t||dt.parseTrackName(e);this._targetGroup=s,this._bindings=s.subscribe_(e,n)}getValue(s,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(s,e)}setValue(s,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(s,e)}bind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].bind()}unbind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].unbind()}},dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray],dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wm=new Float32Array(1);var vs=class{constructor(e,t,n=0,i=1/0){this.ray=new qn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Pl(e,this,n,t),n.sort(Rh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Pl(e[i],this,n,t);return n.sort(Rh),n}};function Rh(s,e){return s.distance-e.distance}function Pl(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){let i=s.children;for(let r=0,a=i.length;r<a;r++)Pl(i[r],e,t,!0)}}var er=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Xm=new fe;var jm=new C,$m=new C;var qm=new C;var Ym=new C,Zm=new Ye,Jm=new Ye;var Km=new C,Qm=new Ce,ef=new Ce;var tr=class extends il{constructor(e=10,t=10,n=4473924,i=8947848){n=new Ce(n),i=new Ce(i);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let u=0,d=0,p=-o;u<=t;u++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let f=u===r?n:i;f.toArray(c,d),d+=3,f.toArray(c,d),d+=3,f.toArray(c,d),d+=3,f.toArray(c,d),d+=3}let h=new at;h.setAttribute("position",new Oe(l,3)),h.setAttribute("color",new Oe(c,3)),super(h,new fa({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var tf=new C,nf=new C,sf=new C;var rf=new C,af=new Ws;var of=new Nn;var lf=new C;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Qh={type:"change"},kl={type:"start"},eu={type:"end"},Ua=new qn,tu=new on,Np=Math.cos(70*At.DEG2RAD),Na=class extends Un{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:nn.ROTATE,MIDDLE:nn.DOLLY,RIGHT:nn.PAN},this.touches={ONE:fn.ROTATE,TWO:fn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(G){G.addEventListener("keydown",Ae),this._domElementKeyEvents=G},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Ae),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Qh),n.update(),r=i.NONE},this.update=(function(){let G=new C,we=new cn().setFromUnitVectors(e.up,new C(0,1,0)),Fe=we.clone().invert(),$e=new C,ee=new cn,xt=new C,pt=2*Math.PI;return function(On=null){let gn=n.object.position;G.copy(gn).sub(n.target),G.applyQuaternion(we),o.setFromVector3(G),n.autoRotate&&r===i.NONE&&z(I(On)),n.enableDamping?(o.theta+=l.theta*n.dampingFactor,o.phi+=l.phi*n.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let kt=n.minAzimuthAngle,re=n.maxAzimuthAngle;isFinite(kt)&&isFinite(re)&&(kt<-Math.PI?kt+=pt:kt>Math.PI&&(kt-=pt),re<-Math.PI?re+=pt:re>Math.PI&&(re-=pt),kt<=re?o.theta=Math.max(kt,Math.min(re,o.theta)):o.theta=o.theta>(kt+re)/2?Math.max(kt,o.theta):Math.min(re,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&x||n.object.isOrthographicCamera?o.radius=k(o.radius):o.radius=k(o.radius*c),G.setFromSpherical(o),G.applyQuaternion(Fe),gn.copy(n.target).add(G),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let D=!1;if(n.zoomToCursor&&x){let $=null;if(n.object.isPerspectiveCamera){let V=G.length();$=k(V*c);let me=V-$;n.object.position.addScaledVector(E,me),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let V=new C(M.x,M.y,0);V.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),D=!0;let me=new C(M.x,M.y,0);me.unproject(n.object),n.object.position.sub(me).add(V),n.object.updateMatrixWorld(),$=G.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;$!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar($).add(n.object.position):(Ua.origin.copy(n.object.position),Ua.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Ua.direction))<Np?e.lookAt(n.target):(tu.setFromNormalAndCoplanarPoint(n.object.up,n.target),Ua.intersectPlane(tu,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),D=!0);return c=1,x=!1,D||$e.distanceToSquared(n.object.position)>a||8*(1-ee.dot(n.object.quaternion))>a||xt.distanceToSquared(n.target)>0?(n.dispatchEvent(Qh),$e.copy(n.object.position),ee.copy(n.object.quaternion),xt.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",Ie),n.domElement.removeEventListener("pointerdown",ge),n.domElement.removeEventListener("pointercancel",Ee),n.domElement.removeEventListener("wheel",Re),n.domElement.removeEventListener("pointermove",xe),n.domElement.removeEventListener("pointerup",Ee),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",Ae),n._domElementKeyEvents=null)};let n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=i.NONE,a=1e-6,o=new er,l=new er,c=1,h=new C,u=new fe,d=new fe,p=new fe,f=new fe,g=new fe,m=new fe,_=new fe,y=new fe,v=new fe,E=new C,M=new fe,x=!1,b=[],T={};function I(G){return G!==null?2*Math.PI/60*n.autoRotateSpeed*G:2*Math.PI/60/60*n.autoRotateSpeed}function U(G){let we=Math.abs(G)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*we)}function z(G){l.theta-=G}function P(G){l.phi-=G}let N=(function(){let G=new C;return function(Fe,$e){G.setFromMatrixColumn($e,0),G.multiplyScalar(-Fe),h.add(G)}})(),H=(function(){let G=new C;return function(Fe,$e){n.screenSpacePanning===!0?G.setFromMatrixColumn($e,1):(G.setFromMatrixColumn($e,0),G.crossVectors(n.object.up,G)),G.multiplyScalar(Fe),h.add(G)}})(),Y=(function(){let G=new C;return function(Fe,$e){let ee=n.domElement;if(n.object.isPerspectiveCamera){let xt=n.object.position;G.copy(xt).sub(n.target);let pt=G.length();pt*=Math.tan(n.object.fov/2*Math.PI/180),N(2*Fe*pt/ee.clientHeight,n.object.matrix),H(2*$e*pt/ee.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(N(Fe*(n.object.right-n.object.left)/n.object.zoom/ee.clientWidth,n.object.matrix),H($e*(n.object.top-n.object.bottom)/n.object.zoom/ee.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function oe(G){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=G:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function q(G){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=G:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function B(G,we){if(!n.zoomToCursor)return;x=!0;let Fe=n.domElement.getBoundingClientRect(),$e=G-Fe.left,ee=we-Fe.top,xt=Fe.width,pt=Fe.height;M.x=$e/xt*2-1,M.y=-(ee/pt)*2+1,E.set(M.x,M.y,1).unproject(n.object).sub(n.object.position).normalize()}function k(G){return Math.max(n.minDistance,Math.min(n.maxDistance,G))}function F(G){u.set(G.clientX,G.clientY)}function Z(G){B(G.clientX,G.clientX),_.set(G.clientX,G.clientY)}function ve(G){f.set(G.clientX,G.clientY)}function w(G){d.set(G.clientX,G.clientY),p.subVectors(d,u).multiplyScalar(n.rotateSpeed);let we=n.domElement;z(2*Math.PI*p.x/we.clientHeight),P(2*Math.PI*p.y/we.clientHeight),u.copy(d),n.update()}function R(G){y.set(G.clientX,G.clientY),v.subVectors(y,_),v.y>0?oe(U(v.y)):v.y<0&&q(U(v.y)),_.copy(y),n.update()}function X(G){g.set(G.clientX,G.clientY),m.subVectors(g,f).multiplyScalar(n.panSpeed),Y(m.x,m.y),f.copy(g),n.update()}function ne(G){B(G.clientX,G.clientY),G.deltaY<0?q(U(G.deltaY)):G.deltaY>0&&oe(U(G.deltaY)),n.update()}function O(G){let we=!1;switch(G.code){case n.keys.UP:G.ctrlKey||G.metaKey||G.shiftKey?P(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):Y(0,n.keyPanSpeed),we=!0;break;case n.keys.BOTTOM:G.ctrlKey||G.metaKey||G.shiftKey?P(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):Y(0,-n.keyPanSpeed),we=!0;break;case n.keys.LEFT:G.ctrlKey||G.metaKey||G.shiftKey?z(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):Y(n.keyPanSpeed,0),we=!0;break;case n.keys.RIGHT:G.ctrlKey||G.metaKey||G.shiftKey?z(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):Y(-n.keyPanSpeed,0),we=!0;break}we&&(G.preventDefault(),n.update())}function se(G){if(b.length===1)u.set(G.pageX,G.pageY);else{let we=Pt(G),Fe=.5*(G.pageX+we.x),$e=.5*(G.pageY+we.y);u.set(Fe,$e)}}function W(G){if(b.length===1)f.set(G.pageX,G.pageY);else{let we=Pt(G),Fe=.5*(G.pageX+we.x),$e=.5*(G.pageY+we.y);f.set(Fe,$e)}}function j(G){let we=Pt(G),Fe=G.pageX-we.x,$e=G.pageY-we.y,ee=Math.sqrt(Fe*Fe+$e*$e);_.set(0,ee)}function K(G){n.enableZoom&&j(G),n.enablePan&&W(G)}function he(G){n.enableZoom&&j(G),n.enableRotate&&se(G)}function Q(G){if(b.length==1)d.set(G.pageX,G.pageY);else{let Fe=Pt(G),$e=.5*(G.pageX+Fe.x),ee=.5*(G.pageY+Fe.y);d.set($e,ee)}p.subVectors(d,u).multiplyScalar(n.rotateSpeed);let we=n.domElement;z(2*Math.PI*p.x/we.clientHeight),P(2*Math.PI*p.y/we.clientHeight),u.copy(d)}function S(G){if(b.length===1)g.set(G.pageX,G.pageY);else{let we=Pt(G),Fe=.5*(G.pageX+we.x),$e=.5*(G.pageY+we.y);g.set(Fe,$e)}m.subVectors(g,f).multiplyScalar(n.panSpeed),Y(m.x,m.y),f.copy(g)}function le(G){let we=Pt(G),Fe=G.pageX-we.x,$e=G.pageY-we.y,ee=Math.sqrt(Fe*Fe+$e*$e);y.set(0,ee),v.set(0,Math.pow(y.y/_.y,n.zoomSpeed)),oe(v.y),_.copy(y);let xt=(G.pageX+we.x)*.5,pt=(G.pageY+we.y)*.5;B(xt,pt)}function J(G){n.enableZoom&&le(G),n.enablePan&&S(G)}function ie(G){n.enableZoom&&le(G),n.enableRotate&&Q(G)}function ge(G){n.enabled!==!1&&(b.length===0&&(n.domElement.setPointerCapture(G.pointerId),n.domElement.addEventListener("pointermove",xe),n.domElement.addEventListener("pointerup",Ee)),Ne(G),G.pointerType==="touch"?ke(G):Se(G))}function xe(G){n.enabled!==!1&&(G.pointerType==="touch"?ct(G):He(G))}function Ee(G){Ve(G),b.length===0&&(n.domElement.releasePointerCapture(G.pointerId),n.domElement.removeEventListener("pointermove",xe),n.domElement.removeEventListener("pointerup",Ee)),n.dispatchEvent(eu),r=i.NONE}function Se(G){let we;switch(G.button){case 0:we=n.mouseButtons.LEFT;break;case 1:we=n.mouseButtons.MIDDLE;break;case 2:we=n.mouseButtons.RIGHT;break;default:we=-1}switch(we){case nn.DOLLY:if(n.enableZoom===!1)return;Z(G),r=i.DOLLY;break;case nn.ROTATE:if(G.ctrlKey||G.metaKey||G.shiftKey){if(n.enablePan===!1)return;ve(G),r=i.PAN}else{if(n.enableRotate===!1)return;F(G),r=i.ROTATE}break;case nn.PAN:if(G.ctrlKey||G.metaKey||G.shiftKey){if(n.enableRotate===!1)return;F(G),r=i.ROTATE}else{if(n.enablePan===!1)return;ve(G),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(kl)}function He(G){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;w(G);break;case i.DOLLY:if(n.enableZoom===!1)return;R(G);break;case i.PAN:if(n.enablePan===!1)return;X(G);break}}function Re(G){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(G.preventDefault(),n.dispatchEvent(kl),ne(G),n.dispatchEvent(eu))}function Ae(G){n.enabled===!1||n.enablePan===!1||O(G)}function ke(G){switch(qt(G),b.length){case 1:switch(n.touches.ONE){case fn.ROTATE:if(n.enableRotate===!1)return;se(G),r=i.TOUCH_ROTATE;break;case fn.PAN:if(n.enablePan===!1)return;W(G),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case fn.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;K(G),r=i.TOUCH_DOLLY_PAN;break;case fn.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;he(G),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(kl)}function ct(G){switch(qt(G),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;Q(G),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;S(G),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;J(G),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ie(G),n.update();break;default:r=i.NONE}}function Ie(G){n.enabled!==!1&&G.preventDefault()}function Ne(G){b.push(G.pointerId)}function Ve(G){delete T[G.pointerId];for(let we=0;we<b.length;we++)if(b[we]==G.pointerId){b.splice(we,1);return}}function qt(G){let we=T[G.pointerId];we===void 0&&(we=new fe,T[G.pointerId]=we),we.set(G.pageX,G.pageY)}function Pt(G){let we=G.pointerId===b[0]?b[1]:b[0];return T[we]}n.domElement.addEventListener("contextmenu",Ie),n.domElement.addEventListener("pointerdown",ge),n.domElement.addEventListener("pointercancel",Ee),n.domElement.addEventListener("wheel",Re,{passive:!1}),this.update()}};var Hp={2025:[1,29],2026:[2,17],2027:[2,6],2028:[1,26],2029:[2,13],2030:[2,3],2031:[1,23],2032:[2,11],2033:[1,31],2034:[2,19],2035:[2,8]},Op={2025:[10,6],2026:[9,25],2027:[9,15],2028:[10,3],2029:[9,22],2030:[9,12],2031:[10,1],2032:[9,19],2033:[9,8],2034:[9,27],2035:[9,16]},xs={christmas:{id:"christmas",label:"\u{1F384} \u8056\u8A95\u51AC\u96EA\u5B63"},lunar_new_year:{id:"lunar_new_year",label:"\u{1F3EE} \u8FB2\u66C6\u6625\u7BC0"},halloween:{id:"halloween",label:"\u{1F383} \u842C\u8056\u591C"},mid_autumn:{id:"mid_autumn",label:"\u{1F315} \u4E2D\u79CB\u4F73\u7BC0"}};function Es(s,e,t,n,i=10){let r=Date.UTC(s.getFullYear(),s.getMonth(),s.getDate()),a=Date.UTC(e,t-1,n);return Math.abs(r-a)/864e5<=i}function nu(s=new Date){try{if(typeof window<"u"){let n=[];try{window.location&&window.location.search&&n.push(window.location.search)}catch{}try{window.parent&&window.parent!==window&&window.parent.location&&window.parent.location.search&&n.push(window.parent.location.search)}catch{}try{window.top&&window.top!==window&&window.top.location&&window.top.location.search&&n.push(window.top.location.search)}catch{}for(let i of n){let r=new URLSearchParams(i).get("festival");if(r==="none")return null;if(r&&xs[r])return xs[r]}}}catch{}let e=s.getFullYear();if(Es(s,e,12,25,10)||Es(s,e-1,12,25,10)||Es(s,e+1,12,25,10))return xs.christmas;for(let n of[e-1,e,e+1]){let i=Hp[n];if(i&&Es(s,n,i[0],i[1],10))return xs.lunar_new_year}let t=Op[e];return t&&Es(s,e,t[0],t[1],10)?xs.mid_autumn:Es(s,e,10,31,10)?xs.halloween:null}function Ni(s,e=1,t=1){let n=document.createElement("canvas");n.width=256,n.height=256,s(n.getContext("2d"),256);let i=new Li(n);return i.wrapS=i.wrapT=hi,i.repeat.set(e,t),i.colorSpace=bt,i}var ze=(s,e={})=>new $t({color:s,roughness:e.roughness??.84,metalness:e.metalness??.05,...e});function iu(s){let e=new Le;e.position.set(1.2,0,-11);let t=(c=.72,h=.68,u=5387035)=>{let d=new Le,p=ze(u,{roughness:.85}),f=new A(new ae(c,h,.1),p),g=new A(new ae(c-.14,h-.14,.12),ze(1981023,{emissive:16498468,emissiveIntensity:.85,roughness:.25})),m=new A(new ae(c-.1,.05,.13),p),_=new A(new ae(.05,h-.1,.13),p);return d.add(f,g,m,_),d},n=(c=16498468,h=16096779)=>{let u=new Le,d=new A(new Te(.06,.11,.06,6),ze(3359061,{metalness:.6}));d.position.y=.11;let p=new A(new Te(.08,.07,.16,6),ze(c,{emissive:h,emissiveIntensity:1.5,roughness:.2}));return u.add(d,p),u},i=new Le;{let c=ze(15786436,{roughness:.9,side:pi}),h=ze(14205851,{roughness:.9}),u=ze(8146219,{roughness:.85}),d=new A(new ae(3.2,.14,3.2),ze(9263922,{roughness:.88}));d.position.y=.07,d.receiveShadow=!0;let p=new Zn;p.moveTo(-1.25,0),p.lineTo(1.25,0),p.lineTo(0,1.85),p.closePath();let f=new di(p,{depth:2.5,bevelEnabled:!1});f.translate(0,.12,-1.25);let g=new A(f,c);g.castShadow=!0,g.receiveShadow=!0;let m=new A(new Te(.045,.045,2.85,8),u);m.rotation.x=Math.PI/2,m.position.set(0,1.98,0);let _=new A(new Te(.04,.05,1.95,8),u);_.position.set(0,1.04,1.32);let y=new A(new yt(.55,1.28,3),ze(1976635,{roughness:.95}));y.scale.set(.95,1,.15),y.position.set(0,.76,1.24);let v=new A(new Te(.11,.13,1.15,8),h);v.position.set(-.46,.7,1.28),v.rotation.z=-.35;let E=v.clone();E.position.x=.46,E.rotation.z=.35;let M=n(6220500,1357990);M.position.set(0,1.7,1.38);let x=new A(new ae(.46,.38,.46),u);x.position.set(1.38,.31,.55),x.castShadow=!0,i.add(d,g,m,_,y,v,E,M,x)}let r=new Le;{let c=ze(15918799,{roughness:.9}),h=ze(5401919,{roughness:.85,side:pi}),u=ze(14337699,{roughness:.9}),d=ze(7029286,{roughness:.85}),p=new A(new ae(3.2,.14,3.4),ze(9263922,{roughness:.85}));p.position.set(0,.07,.16),p.receiveShadow=!0,p.castShadow=!0;let f=new Zn;f.moveTo(-1.38,0),f.lineTo(1.38,0),f.lineTo(1.18,.82),f.lineTo(0,2.02),f.lineTo(-1.18,.82),f.closePath();let g=new di(f,{depth:2.35,bevelEnabled:!1});g.translate(0,.14,-1.35);let m=new A(g,c);m.castShadow=!0,m.receiveShadow=!0;let _=new A(new ae(1.75,.06,3.25),h);_.position.set(-.72,1.6,.12),_.rotation.z=.78,_.castShadow=!0;let y=new A(new ae(1.75,.06,3.25),h);y.position.set(.72,1.6,.12),y.rotation.z=-.78,y.castShadow=!0;let v=new A(new Te(.045,.045,3.35,8),d);v.rotation.x=Math.PI/2,v.position.set(0,2.22,.12);let E=new A(new Te(.04,.045,2.15,8),d);E.position.set(0,1.16,1.68);let M=new A(new ae(.76,1.25,.08),ze(1976635,{roughness:.95}));M.position.set(0,.78,1);let x=new A(new Te(.11,.13,1.25,8),u);x.position.set(-.46,.78,1.05),x.rotation.z=-.18;let b=x.clone();b.position.x=.46,b.rotation.z=.18;let T=n();T.position.set(0,1.93,1.56),r.add(p,m,_,y,v,E,M,x,b,T),[-1.12,1.12].forEach(I=>{let U=new A(new Te(.035,.04,1.15,8),d);U.position.set(I,.66,1.62),U.castShadow=!0,r.add(U)})}let a=new Le;{let c=Ni((H,Y)=>{H.fillStyle="#b68456",H.fillRect(0,0,Y,Y);for(let oe=0;oe<8;oe++)H.fillStyle=oe%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",H.fillRect(0,oe*32,Y,29),H.fillStyle="#6b4226",H.fillRect(0,oe*32+29,Y,3)}),h=Ni((H,Y)=>{H.fillStyle="#6d3a24",H.fillRect(0,0,Y,Y);for(let oe=0;oe<10;oe++)H.fillStyle="#432214",H.fillRect(0,oe*25.6+22,Y,3)}),u=ze(16777215,{map:c,roughness:.84}),d=ze(5123865,{roughness:.86}),p=ze(16777215,{map:h,roughness:.82}),f=ze(7898779,{roughness:.9,flatShading:!0}),g=new A(new ae(3.4,.24,3.4),f);g.position.set(0,.12,0),g.receiveShadow=!0,g.castShadow=!0;let m=new A(new ae(2.9,1.65,2.8),u);m.position.set(0,1.06,0),m.castShadow=!0,m.receiveShadow=!0,a.add(g,m),[[-1.45,-1.4],[1.45,-1.4],[-1.45,1.4],[1.45,1.4]].forEach(([H,Y])=>{let oe=new A(new ae(.18,1.7,.18),d);oe.position.set(H,1.06,Y),oe.castShadow=!0,a.add(oe)});let _=new A(new ae(3.08,.12,.14),d);_.position.set(0,1.88,1.4);let y=new A(new ae(2.05,.16,3.3),p);y.position.set(-.85,2.34,0),y.rotation.z=.56,y.castShadow=!0;let v=new A(new ae(2.05,.16,3.3),p);v.position.set(.85,2.34,0),v.rotation.z=-.56,v.castShadow=!0;let E=new Zn;E.moveTo(-1.45,0),E.lineTo(1.45,0),E.lineTo(0,.96),E.closePath();let M=new di(E,{depth:2.78,bevelEnabled:!1});M.translate(0,1.88,-1.39);let x=new A(M,ze(14202249,{roughness:.85})),b=new A(new ae(.58,2.75,.58),f);b.position.set(1.22,1.61,-.55),b.castShadow=!0;let T=new A(new ae(.7,.14,.7),f);T.position.set(1.22,3.01,-.55);let I=new A(new ae(.78,1.24,.12),d);I.position.set(-.45,.86,1.42);let U=new A(new ae(1.1,.14,.5),d);U.position.set(-.45,.14,1.65);let z=t(.76,.68,5387035);z.position.set(.65,1.11,1.41);let P=t(.84,.72,5387035);P.rotation.y=Math.PI/2,P.position.set(-1.46,1.11,0);let N=n();N.position.set(-.98,1.31,1.48),a.add(_,y,v,x,b,T,I,U,z,P,N)}let o=new Le;{let c=ze(6583435,{roughness:.9,flatShading:!0}),h=ze(9741240,{roughness:.85}),u=ze(15195336,{roughness:.88}),d=ze(4138516,{roughness:.86}),p=ze(3359061,{roughness:.75}),f=new A(new ae(4,.3,4),c);f.position.set(0,.15,0),f.receiveShadow=!0,f.castShadow=!0;let g=new A(new ae(1.4,.14,.55),h);g.position.set(0,.08,2.2);let m=new A(new ae(3.5,1.45,3.2),c);m.position.set(0,1.02,-.1),m.castShadow=!0,m.receiveShadow=!0;let _=new A(new ae(3.4,.85,3.1),u);_.position.set(0,2.16,-.1),_.castShadow=!0,o.add(f,g,m,_),[[-1.72,-1.68],[1.72,-1.68],[-1.72,1.48],[1.72,1.48]].forEach(([oe,q])=>{let B=new A(new ae(.22,2.35,.22),d);B.position.set(oe,1.46,q),B.castShadow=!0,o.add(B)});let y=new A(new ae(3.62,.14,3.32),d);y.position.set(0,1.76,-.1);let v=new Zn;v.moveTo(-1.82,0),v.lineTo(1.82,0),v.lineTo(0,1.35),v.closePath();let E=new di(v,{depth:3.14,bevelEnabled:!1});E.translate(0,2.58,-1.67);let M=new A(E,u),x=new A(new ae(2.55,.18,3.65),p);x.position.set(-1.05,3.2,-.1),x.rotation.z=.65,x.castShadow=!0;let b=new A(new ae(2.55,.18,3.65),p);b.position.set(1.05,3.2,-.1),b.rotation.z=-.65,b.castShadow=!0;let T=new A(new ae(.76,2.4,.76),c);T.position.set(1.52,1.34,-.65),T.castShadow=!0;let I=new A(new ae(.58,1.85,.58),c);I.position.set(1.52,3.14,-.65),I.castShadow=!0;let U=new A(new ae(.74,.14,.74),h);U.position.set(1.52,4.09,-.65);let z=new A(new ae(.92,1.36,.14),d);z.position.set(0,.99,1.51);let P=new A(new ae(1.45,.12,.65),p);P.position.set(0,1.8,1.76),P.rotation.x=.22;let N=t(.68,.74,4138516);N.position.set(-1.05,1.09,1.52);let H=t(.68,.74,4138516);H.position.set(1.05,1.09,1.52);let Y=t(.64,.64,4138516);Y.position.set(0,2.19,1.46),o.add(y,M,x,b,T,I,U,z,P,N,H,Y),[-.78,.78].forEach(oe=>{let q=n(16707722,16096779);q.position.set(oe,1.39,1.62);let B=new A(new Te(.18,.14,.26,8),h);B.position.set(oe*1.15,.44,1.75);let k=new A(new wt(.24,0),ze(1483594));k.position.set(oe*1.15,.66,1.75),o.add(q,B,k)})}let l={1:i,2:r,3:a,4:o};return Object.values(l).forEach(c=>{c.visible=!1,c.traverse(h=>{h.isMesh&&s(h,"tent")}),e.add(c)}),i.visible=!0,{group:e,levels:l}}var Ms=[{lv:1,name:"\u5192\u96AA\u5E06\u5E03\u5E33\u7BF7",size:6,wallH:3.8,camD:17.8,targetY:1.45,floorTex:"woodFloor",floorBaseColor:4929057,wallTex:"wallCanvas",trimColor:8740412,showBackWin:!1,showSideWin:!1,showBaseboard:!1},{lv:2,name:"\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7",size:7,wallH:4.2,camD:18.6,targetY:1.5,floorTex:"woodFloor",floorBaseColor:6044193,wallTex:"wallCanvas",trimColor:7029286,showBackWin:!0,showSideWin:!1,showBaseboard:!0},{lv:3,name:"\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B",size:8,wallH:4.6,camD:19.5,targetY:1.6,floorTex:"woodFloor",floorBaseColor:6044193,wallTex:"wallWood",trimColor:7029286,showBackWin:!0,showSideWin:!1,showBaseboard:!0},{lv:4,name:"\u77F3\u780C\u838A\u5712\u5B85\u90B8",size:9.5,wallH:5.2,camD:21.2,targetY:1.75,floorTex:"stoneFloor",floorBaseColor:4674921,wallTex:"wallWood",trimColor:4860950,showBackWin:!0,showSideWin:!0,showBaseboard:!0}],Ui=[{id:"bed",name:"\u6696\u85CD\u7761\u888B\u5E8A",icon:"\u{1F6CF}\uFE0F",defaultX:-2.2,defaultZ:-2.2,halfW:.8,halfD:1.1},{id:"rug",name:"\u6696\u6A58\u7DE8\u7E54\u5730\u6BEF",icon:"\u{1F9F6}",defaultX:.5,defaultZ:.5,halfW:1.35,halfD:1.05},{id:"lantern",name:"\u9B54\u6676\u71DF\u71C8\u67B6",icon:"\u{1F3EE}",defaultX:-3,defaultZ:1.8,halfW:.52,halfD:.38},{id:"table",name:"\u539F\u6728\u5C0F\u8336\u51E0",icon:"\u{1FA91}",defaultX:.5,defaultZ:.5,halfW:.72,halfD:.72},{id:"plant",name:"\u7FE0\u7DA0\u76C6\u683D",icon:"\u{1FAB4}",defaultX:2.8,defaultZ:-2.6,halfW:.42,halfD:.42},{id:"trophy",name:"\u9EC3\u91D1\u9B54\u6676",icon:"\u{1F48E}",defaultX:2.8,defaultZ:2.4,halfW:.4,halfD:.4},{id:"hearth",name:"\u77F3\u780C\u6696\u58C1\u7210",icon:"\u{1F525}",defaultX:1,defaultZ:-3.2,halfW:.8,halfD:.45},{id:"chest",name:"\u9435\u7B8D\u5132\u7269\u7BB1",icon:"\u{1F4E6}",defaultX:-3,defaultZ:.2,halfW:.52,halfD:.36}];function su({scene:s,camera:e,controls:t,canvas:n,store:i,onOpenChest:r,onExit:a}){let o={woodFloor:Ni((D,$)=>{D.fillStyle="#b78352",D.fillRect(0,0,$,$);for(let V=0;V<$;V+=32)D.fillStyle=V/32%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",D.fillRect(0,V,$,30),D.fillStyle="rgba(65,34,12,0.35)",D.fillRect(0,V+30,$,2),D.fillRect(V*7%180+36,V,2,30)},3,3),stoneFloor:Ni((D,$)=>{D.fillStyle="#64748b",D.fillRect(0,0,$,$);for(let V=0;V<$;V+=64)for(let me=0;me<$;me+=64)D.fillStyle=(me+V)/64%2===0?"#7c8ea3":"#6c7e93",D.fillRect(me+2,V+2,60,60)},3,3),wallWood:Ni((D,$)=>{D.fillStyle="#d9b991",D.fillRect(0,0,$,$);for(let V=0;V<$;V+=32)D.fillStyle=V/32%2===0?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.05)",D.fillRect(V,0,30,$),D.fillStyle="rgba(92,55,25,0.22)",D.fillRect(V+30,0,2,$)},3,1.5),wallCanvas:Ni((D,$)=>{D.fillStyle="#efe2cc",D.fillRect(0,0,$,$),D.strokeStyle="rgba(140,105,65,0.12)";for(let V=0;V<$;V+=16)D.beginPath(),D.moveTo(V,0),D.lineTo(V,$),D.stroke(),D.beginPath(),D.moveTo(0,V),D.lineTo($,V),D.stroke()},3,2.5),rug:Ni((D,$)=>{D.fillStyle="#ea580c",D.fillRect(0,0,$,$),D.strokeStyle="#fde68a",D.lineWidth=10,D.strokeRect(18,18,$-36,$-36),D.fillStyle="#fed7aa",D.beginPath(),D.moveTo($/2,48),D.lineTo($-48,$/2),D.lineTo($/2,$-48),D.lineTo(48,$/2),D.closePath(),D.fill()},1,1)},l=new Le;l.visible=!1,s.add(l);let c=ze(6044193,{roughness:.9}),h=new A(new ae(1,.4,1),c);h.position.y=-.2,h.receiveShadow=!0,l.add(h);let u=ze(16777215,{map:o.woodFloor,roughness:.78}),d=new A(new ae(1,.04,1),u);d.position.y=.02,d.receiveShadow=!0,l.add(d);let p=new tr(8,8,6220500,9741240);p.position.y=.045,p.material.transparent=!0,p.material.opacity=.35,p.visible=!1,l.add(p);let f=ze(16777215,{map:o.wallWood,roughness:.85}),g=new A(new ae(1,1,.2),f);g.receiveShadow=!0,g.castShadow=!0;let m=new A(new ae(.2,1,1),f);m.receiveShadow=!0,m.castShadow=!0,l.add(g,m);let _=ze(7029286,{roughness:.85}),y=new A(new ae(.26,1,.26),_),v=new A(new ae(1,.16,.26),_),E=new A(new ae(.26,.16,1),_),M=new A(new ae(1,.36,.08),_),x=new A(new ae(.08,.36,1),_);l.add(y,v,E,M,x);let b=()=>{let D=new Le,$=new A(new ae(1.8,1.55,.24),_),V=new A(new ae(1.48,1.26,.26),ze(1981023,{emissive:3718648,emissiveIntensity:.45,roughness:.2})),me=new A(new ae(1.52,.07,.28),_),_e=new A(new ae(.07,1.28,.28),_);return D.add($,V,me,_e),D},T=b(),I=b();I.rotation.y=Math.PI/2,l.add(T,I);let U=new Le,z=new jt({color:16498468,side:pi}),P=new A(new tn(1,.08),z);P.rotation.x=-Math.PI/2;let N=new A(new tn(1,.08),z);N.rotation.x=-Math.PI/2;let H=new A(new tn(.08,1),z);H.rotation.x=-Math.PI/2;let Y=new A(new tn(.08,1),z);Y.rotation.x=-Math.PI/2,U.add(P,N,H,Y),U.position.y=.065,U.visible=!1,l.add(U);let oe=[];function q(D){let $=new Le,V=ze(9263922,{roughness:.85}),me=ze(5387035,{roughness:.88}),_e=ze(4674921,{roughness:.35,metalness:.8});if(D==="bed"){let De=new A(new ae(1.5,.26,2.1),me);De.position.y=.2,De.castShadow=!0;let Pe=new A(new ae(1.5,.72,.14),me);Pe.position.set(0,.52,-.98),Pe.castShadow=!0;let We=new A(new ae(1.36,.2,1.92),ze(16317180));We.position.y=.4;let qe=new A(new ae(1.4,.22,1.3),ze(165063,{roughness:.85}));qe.position.set(0,.42,.32),qe.castShadow=!0;let st=new A(new ae(.86,.14,.42),ze(16708551));st.position.set(0,.54,-.68),$.add(De,Pe,We,qe,st)}else if(D==="rug"){let De=new A(new ae(2.6,.03,2),ze(16777215,{map:o.rug,roughness:.95}));De.position.y=.045,De.receiveShadow=!0,$.add(De)}else if(D==="lantern"){let De=new A(new Te(.24,.3,.14,8),me);De.position.y=.1;let Pe=new A(new Te(.05,.06,1.7,8),me);Pe.position.y=.95,Pe.castShadow=!0;let We=new A(new ae(.45,.06,.06),me);We.position.set(.18,1.75,0);let qe=new A(new Ut(.18,0),ze(6220500,{emissive:1357990,emissiveIntensity:1.8,roughness:.2}));qe.position.set(.36,1.52,0),$.add(De,Pe,We,qe),oe.push({type:"spin",mesh:qe})}else if(D==="table"){let De=new A(new Te(.68,.68,.08,16),V);De.position.y=.62,De.castShadow=!0;let Pe=new A(new Te(.08,.14,.58,8),me);Pe.position.y=.31,Pe.castShadow=!0;let We=new A(new Te(.09,.08,.16,10),ze(3718648));We.position.set(.18,.74,.12);let qe=new A(new ae(.34,.06,.24),ze(11817737));qe.position.set(-.18,.69,-.08),qe.rotation.y=.35,$.add(De,Pe,We,qe)}else if(D==="plant"){let De=new A(new Te(.28,.2,.36,12),ze(11817737));De.position.y=.21,De.castShadow=!0,$.add(De);for(let Pe=0;Pe<6;Pe++){let We=Pe/6*Math.PI*2,qe=new A(new yt(.16,.56,5),ze(Pe%2===0?2278750:1483594));qe.position.set(Math.cos(We)*.12,.54,Math.sin(We)*.12),qe.rotation.z=-Math.cos(We)*.45,qe.rotation.x=Math.sin(We)*.45,qe.castShadow=!0,$.add(qe)}}else if(D==="trophy"){let De=new A(new Te(.28,.34,.62,8),ze(4674921));De.position.y=.33,De.castShadow=!0;let Pe=new A(new Ut(.24,0),ze(16436245,{emissive:16096779,emissiveIntensity:1.2,metalness:.4,roughness:.18}));Pe.position.y=.94,$.add(De,Pe),oe.push({type:"spin",mesh:Pe})}else if(D==="hearth"){let De=ze(6583435,{roughness:.92,flatShading:!0}),Pe=new A(new ae(1.5,1.35,.72),De);Pe.position.y=.7,Pe.castShadow=!0;let We=new A(new ae(.75,2.1,.55),De);We.position.y=2.3,We.castShadow=!0;let qe=new A(new ae(.85,.65,.25),ze(988970));qe.position.set(0,.42,.28);let st=new A(new yt(.24,.46,7),new jt({color:16747039}));st.position.set(0,.36,.32),$.add(Pe,We,qe,st),oe.push({type:"flame",mesh:st})}else if(D==="chest"){let De=new A(new ae(.95,.56,.62),me);De.position.y=.31,De.castShadow=!0;let Pe=new A(new ae(.97,.1,.64),_e);Pe.position.y=.44;let We=new A(new ae(.14,.18,.06),ze(16436245,{metalness:.7,roughness:.3}));We.position.set(0,.42,.32),$.add(De,Pe,We)}return $}let B=0,k=Ms[0].size,F=Ms[0].wallH,Z=k/2,ve=!1,w=null,R=null,X=new Map;function ne(D,$){let V=Ui.find(me=>me.id===D);return V?$%2===1?{hw:V.halfD,hd:V.halfW}:{hw:V.halfW,hd:V.halfD}:{hw:.6,hd:.6}}function O(D,$,V,me,_e=!1){let{hw:De,hd:Pe}=ne(D,$),qe=Ms[B].showBaseboard?.08:.04,st=-Z+qe+De,sn=Z-.04-De,Gt=-Z+qe+Pe,L=Z-.04-Pe,te=_e?Math.round(V*2)/2:V,ce=_e?Math.round(me*2)/2:me;return{x:At.clamp(te,st,sn),z:At.clamp(ce,Gt,L)}}function se(){let D={};X.forEach(($,V)=>{D[V]={x:$.group.position.x,z:$.group.position.z,rotIdx:$.rotIdx}}),i.saveTentLayout({placed:D,themeIdx:R})}function W(){if(!w||!X.has(w)){U.visible=!1;return}let D=X.get(w),{hw:$,hd:V}=ne(w,D.rotIdx),me=$*2,_e=V*2;P.scale.set(me+.08,1,1),P.position.set(0,0,-V),N.scale.set(me+.08,1,1),N.position.set(0,0,V),H.scale.set(1,_e+.08,1),H.position.set(-$,0,0),Y.scale.set(1,_e+.08,1),Y.position.set($,0,0),U.position.set(D.group.position.x,.065,D.group.position.z),U.visible=!0}let j=document.getElementById("tentFurnCatalog"),K=document.getElementById("tentSelBar"),he=document.getElementById("tentSelTitle"),Q=document.getElementById("tentLevelBadge"),S=document.getElementById("btnRotateFloat");function le(){if(j)if(j.innerHTML=Ui.map(D=>{let $=X.has(D.id),V=w===D.id;return`<button type="button" class="tent-furn-chip ${$?"placed":""} ${V?"selected":""}" data-fid="${D.id}"><span>${D.icon}</span><small>${D.name}</small></button>`}).join(""),j.querySelectorAll("[data-fid]").forEach(D=>{D.onclick=()=>ie(D.dataset.fid)}),w&&X.has(w)){let D=Ui.find($=>$.id===w);K.classList.add("show"),he.textContent=`${D.icon} ${D.name}\uFF08\u6309\u4F4F\u50A2\u4FF1\u62D6\u79FB\uFF09`}else K.classList.remove("show")}function J(D){w=D,p.visible=!!D,W(),le()}function ie(D){let $=Ui.find(V=>V.id===D);if($)if(X.has(D))J(D),i.toast(`\u5DF2\u9078\u53D6\u300C${$.name}\u300D\uFF0C\u518D\u6309\u4F4F\u50A2\u4FF1\u5373\u53EF\u62D6\u79FB`);else{let V=q(D),me=O(D,0,$.defaultX,$.defaultZ,!1);V.position.set(me.x,0,me.z),V.traverse(_e=>{_e.isMesh&&(_e.userData.furnId=D)}),l.add(V),X.set(D,{group:V,rotIdx:0}),J(D),se(),i.toast(`\u5DF2\u64FA\u653E\u300C${$.name}\u300D`)}}function ge(){X.forEach($=>l.remove($.group)),X.clear();let D=i.camp.tentLayout;D&&D.placed&&Object.keys(D.placed).length>0?(R=typeof D.themeIdx=="number"?D.themeIdx:null,Object.entries(D.placed).forEach(([$,V])=>{if(!Ui.some(Pe=>Pe.id===$))return;let me=q($),_e=Number(V.rotIdx)||0,De=O($,_e,Number(V.x)||0,Number(V.z)||0,!1);me.position.set(De.x,0,De.z),me.rotation.y=_e*(Math.PI/2),me.traverse(Pe=>{Pe.isMesh&&(Pe.userData.furnId=$)}),l.add(me),X.set($,{group:me,rotIdx:_e})})):["rug","bed","table","lantern","plant","chest"].forEach($=>{let V=Ui.find(De=>De.id===$),me=q($),_e=O($,0,V.defaultX,V.defaultZ,!1);me.position.set(_e.x,0,_e.z),me.traverse(De=>{De.isMesh&&(De.userData.furnId=$)}),l.add(me),X.set($,{group:me,rotIdx:0})}),le()}function xe(){let D=Ms[B],V=window.innerWidth/Math.max(1,window.innerHeight)<1?D.camD:D.camD*.76;t.target.set(0,D.targetY,0),e.position.set(V*.58,D.targetY+V*.58,V*.58),t.minDistance=8,t.maxDistance=30,t.minPolarAngle=Math.PI*.16,t.maxPolarAngle=Math.PI*.44,t.minAzimuthAngle=Math.PI*.06,t.maxAzimuthAngle=Math.PI*.44,t.enablePan=!1,t.update()}function Ee(D){D===0?(u.map=o.woodFloor,f.map=o.wallWood):D===1?(u.map=o.woodFloor,f.map=o.wallCanvas):(u.map=o.stoneFloor,f.map=o.wallWood),u.map.repeat.set(k/2.6,k/2.6),f.map.repeat.set(k/2.6,F/3),u.needsUpdate=!0,f.needsUpdate=!0}function Se(D){let $=Math.max(0,Math.min(Ms.length-1,(D||1)-1));B=$;let V=Ms[$];k=V.size,F=V.wallH,Z=k/2,h.scale.set(k+.4,1,k+.4),c.color.setHex(V.floorBaseColor),d.scale.set(k,1,k),u.map=o[V.floorTex],u.map.repeat.set(k/2.6,k/2.6),u.needsUpdate=!0,g.scale.set(k+.2,F,1),g.position.set(0,F/2,-Z-.1),m.scale.set(1,F,k+.2),m.position.set(-Z-.1,F/2,0),f.map=o[V.wallTex],f.map.repeat.set(k/2.6,F/3),f.needsUpdate=!0,R!==null&&Ee(R),_.color.setHex(V.trimColor),y.scale.set(1,F+.12,1),y.position.set(-Z-.09,F/2+.04,-Z-.09),v.scale.set(k+.28,1,1),v.position.set(0,F+.04,-Z-.1),E.scale.set(1,1,k+.28),E.position.set(-Z-.1,F+.04,0),M.visible=V.showBaseboard,x.visible=V.showBaseboard,M.scale.set(k,1,1),M.position.set(0,.2,-Z+.02),x.scale.set(1,1,k),x.position.set(-Z+.02,.2,0),T.visible=V.showBackWin,V.showBackWin&&T.position.set(-1,2.6,-Z-.09),I.visible=V.showSideWin,V.showSideWin&&I.position.set(-Z-.09,2.6,.8);let me=p.visible;l.remove(p),p=new tr(k,Math.round(k),6220500,9741240),p.position.y=.045,p.material.transparent=!0,p.material.opacity=.35,p.visible=me,l.add(p),X.forEach((_e,De)=>{let Pe=O(De,_e.rotIdx,_e.group.position.x,_e.group.position.z,!1);_e.group.position.set(Pe.x,0,Pe.z)}),W(),Q&&(Q.textContent=`\u26FA Lv.${V.lv} ${V.name} (${V.size}\xD7${V.size})`),ve&&xe()}let He=new vs,Re=new fe,Ae=new on(new C(0,1,0),-.04),ke=new C,ct=new C,Ie=null,Ne=null,Ve=!1,qt=D=>{Re.x=D.clientX/window.innerWidth*2-1,Re.y=-(D.clientY/window.innerHeight)*2+1,He.setFromCamera(Re,e)},Pt=()=>{let D=[];return X.forEach($=>$.group.traverse(V=>{V.isMesh&&D.push(V)})),D};n.addEventListener("pointerdown",D=>{if(ve&&(Ie={x:D.clientX,y:D.clientY},Ve=!1,w&&X.has(w))){qt(D);let $=He.intersectObjects(Pt(),!1);if($.length>0&&$[0].object.userData.furnId===w){Ne=w,t.enabled=!1;let V=X.get(Ne);He.ray.intersectPlane(Ae,ke)?ct.set(V.group.position.x-ke.x,0,V.group.position.z-ke.z):ct.set(0,0,0);try{n.setPointerCapture(D.pointerId)}catch{}D.stopPropagation()}}},{capture:!0}),n.addEventListener("pointermove",D=>{if(!(!ve||!Ne||!X.has(Ne))&&(qt(D),He.ray.intersectPlane(Ae,ke))){let $=X.get(Ne),V=O(Ne,$.rotIdx,ke.x+ct.x,ke.z+ct.z,!0);($.group.position.x!==V.x||$.group.position.z!==V.z)&&($.group.position.set(V.x,0,V.z),U.position.set(V.x,.065,V.z),Ve=!0)}});let G=D=>{if(!ve)return;if(Ne){Ne=null,t.enabled=!0;try{n.releasePointerCapture(D.pointerId)}catch{}Ve&&(se(),i.toast("\u5DF2\u79FB\u52D5\u4F4D\u7F6E")),Ie=null;return}if(!Ie||Math.hypot(D.clientX-Ie.x,D.clientY-Ie.y)>8){Ie=null;return}Ie=null,qt(D);let $=He.intersectObjects(Pt(),!1);if($.length>0&&$[0].object.userData.furnId){let V=$[0].object.userData.furnId;if(V!==w){let me=Ui.find(_e=>_e.id===V);J(V),me&&i.toast(`\u5DF2\u9078\u53D6\u300C${me.name}\u300D\uFF0C\u518D\u6309\u4F4F\u50A2\u4FF1\u5373\u53EF\u62D6\u79FB`)}}else w&&J(null)};n.addEventListener("pointerup",G),n.addEventListener("pointercancel",()=>{Ne&&(Ne=null,t.enabled=!0),Ie=null});let we=0,Fe=D=>{D&&(D.stopPropagation(),D.preventDefault());let $=Date.now();if($-we<180||(we=$,!w||!X.has(w)))return;let V=X.get(w);V.rotIdx=(V.rotIdx+1)%4,V.group.rotation.y=V.rotIdx*(Math.PI/2);let me=O(w,V.rotIdx,V.group.position.x,V.group.position.z,!1);V.group.position.set(me.x,0,me.z),W(),se(),i.toast(`\u5DF2\u65CB\u8F49\u65B9\u5411\uFF08${["\u671D\u524D","\u671D\u53F3","\u671D\u5F8C","\u671D\u5DE6"][V.rotIdx]}\uFF09`)};S&&(S.addEventListener("pointerdown",D=>D.stopPropagation()),S.addEventListener("pointerup",Fe),S.onclick=Fe);let $e=document.getElementById("btnTentStore");$e&&($e.onclick=()=>{if(!w||!X.has(w))return;let D=X.get(w);l.remove(D.group),X.delete(w),J(null),se(),i.toast("\u5DF2\u6536\u8D77\u50A2\u4FF1")});let ee=document.getElementById("btnTentDone");ee&&(ee.onclick=()=>J(null));let xt=document.getElementById("btnTentResetCam");xt&&(xt.onclick=()=>xe());let pt=document.getElementById("btnTentTheme");pt&&(pt.onclick=()=>{R=((R??0)+1)%3,Ee(R),se(),i.toast(["\u4E3B\u984C\uFF1A\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B","\u4E3B\u984C\uFF1A\u7D93\u5178\u7C73\u767D\u5E06\u5E03\u5E33\u7BF7","\u4E3B\u984C\uFF1A\u5192\u96AA\u77F3\u78DA\u5730\u677F"][R])});let Et=document.getElementById("btnExitTent");Et&&(Et.onclick=()=>{J(null),a&&a()});let On=document.getElementById("btnTentChest");On&&(On.onclick=()=>r&&r()),ge(),Se(i.getTentLevel());let gn=new C,kt=-9999,re=-9999;return{tentGroup:l,applyLevel:Se,resetCamera:xe,setActive(D){ve=D,l.visible=D;let $=document.getElementById("tentDecorOverlay");$&&$.classList.toggle("show",D);let V=document.querySelector(".top-hud");V&&(V.style.display=D?"none":"");let me=document.querySelector(".control-hint");me&&(me.style.display=D?"none":""),D?(Se(i.getTentLevel()),xe()):(J(null),S&&S.classList.remove("show"))},update(D,$){if(ve&&(oe.forEach(V=>{V.type==="spin"&&(V.mesh.rotation.y+=D*1.4),V.type==="flame"&&V.mesh.scale.set(1,.85+Math.sin($*10)*.2,1)}),S))if(w&&X.has(w)&&!Ne){let V=X.get(w);gn.set(V.group.position.x,.06,V.group.position.z).project(e);let me=Math.round((gn.x*.5+.5)*window.innerWidth),_e=Math.round((-gn.y*.5+.5)*window.innerHeight+42);(Math.abs(me-kt)>=1||Math.abs(_e-re)>=1)&&(kt=me,re=_e,S.style.left=`${me}px`,S.style.top=`${_e}px`),S.classList.add("show")}else S.classList.remove("show")}}}var Ha=[{id:"tent",label:"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1",pos:new C(1.2,0,-11),labelY:2.8},{id:"farm",label:"\u{1F331} \u6236\u5916\u8FB2\u5730",pos:new C(-2.4,0,-1.8),labelY:3.3},{id:"campfire",label:"\u{1F525} \u71DF\u706B\uFF06\u6599\u7406",pos:new C(.6,0,-7.2),labelY:2.2},{id:"animals",label:"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834",pos:new C(-2.4,0,5.2),labelY:.7},{id:"merchant",label:"\u2693 \u78BC\u982D\u5546\u5E97",pos:new C(-2.8,0,-12.8),labelY:2.3},{id:"airship",label:"\u{1F388} \u98DB\u8247\u78BC\u982D",pos:new C(7.5,.2,-1.6),labelY:2.9}];function Bp(s){s&&s.traverse(e=>{e.geometry&&typeof e.geometry.dispose=="function"&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>{n&&(e.isSprite&&n.map&&typeof n.map.dispose=="function"&&n.map.dispose(),typeof n.dispose=="function"&&n.dispose())})})}function nr(s){if(s)for(;s.children.length;){let e=s.children[0];s.remove(e),Bp(e)}}function Bt(s,e,t=1,n=1){let i=document.createElement("canvas");i.width=s,i.height=s;let r=i.getContext("2d");e(r,s);let a=new Li(i);return a.wrapS=hi,a.wrapT=hi,a.repeat.set(t,n),a.colorSpace=bt,a.needsUpdate=!0,a}var Ge=(()=>{let s=(E,M,x,b,T,I)=>{let U=E.createRadialGradient(M,x,0,M,x,b);U.addColorStop(0,T),U.addColorStop(1,I),E.fillStyle=U,E.beginPath(),E.arc(M,x,b,0,Math.PI*2),E.fill()},e=(E,M,x,b,T,I,U)=>{let z=[0],P=[0];x-T<0&&z.push(M),x+T>M&&z.push(-M),b-T<0&&P.push(M),b+T>M&&P.push(-M);for(let N of z)for(let H of P)s(E,x+N,b+H,T,I,U)},t=Bt(1024,(E,M)=>{E.fillStyle="#3f8258",E.fillRect(0,0,M,M);for(let x=0;x<140;x++){let b=(Math.sin(x*12.9898)*43758.5453%1+1)%1*M,T=(Math.sin(x*78.233)*19283.13%1+1)%1*M,I=48+x%64;e(E,M,b,T,I,x%2===0?"rgba(92,168,112,0.18)":"rgba(38,88,56,0.16)","rgba(63,130,88,0)")}for(let x=0;x<520;x++){let b=(Math.sin(x*45.1)*9182.3%1+1)%1*M,T=(Math.sin(x*91.7)*3719.7%1+1)%1*M,I=6+x%10;e(E,M,b,T,I,x%3===0?"rgba(167,243,208,0.14)":"rgba(74,158,104,0.16)","rgba(63,130,88,0)")}E.lineCap="round";for(let x=0;x<900;x++){let b=(Math.sin(x*27.3+.7)*51823.7%1+1)%1*M,T=(Math.sin(x*63.9+1.9)*29173.3%1+1)%1*M,I=7+x%9,U=((Math.sin(x*11.1)+1)*.5-.5)*6,z=x%3===0?"rgba(134,239,172,0.22)":x%2===0?"rgba(52,120,76,0.25)":"rgba(92,175,118,0.22)",P=[0],N=[0];b-I<0&&P.push(M),b+I>M&&P.push(-M),T-I<0&&N.push(M),T+I>M&&N.push(-M),E.strokeStyle=z,E.lineWidth=1.6+x%2*.8;for(let H of P)for(let Y of N)E.beginPath(),E.moveTo(b+H,T+Y),E.lineTo(b+H+U,T+Y-I),E.stroke()}},4,4);t.anisotropy=4;let n=Bt(256,(E,M)=>{E.fillStyle="#cfd8e3",E.fillRect(0,0,M,M);for(let x=0;x<80;x++){let b=(Math.sin(x*19.7)*24182.3%1+1)%1*M,T=(Math.sin(x*53.3)*17192.7%1+1)%1*M,I=16+x%28;s(E,b,T,I,x%2===0?"rgba(100,116,139,0.22)":"rgba(248,250,252,0.24)","rgba(207,216,227,0)")}for(let x=0;x<140;x++){let b=(Math.sin(x*31.3)*11923.1%1+1)%1*M,T=(Math.sin(x*67.1)*28192.7%1+1)%1*M;s(E,b,T,4+x%5,"rgba(255,255,255,0.16)","rgba(255,255,255,0)")}},2,2),i=Bt(256,(E,M)=>{E.fillStyle="#9b6d43",E.fillRect(0,0,M,M);let x=32;for(let b=0;b<M/x;b++){let T=b*x,I=E.createLinearGradient(0,T,0,T+x);I.addColorStop(0,"rgba(69,26,3,0.16)"),I.addColorStop(.15,b%2===0?"rgba(255,235,205,0.07)":"rgba(69,26,3,0.04)"),I.addColorStop(.85,"rgba(0,0,0,0)"),I.addColorStop(1,"rgba(45,20,6,0.26)"),E.fillStyle=I,E.fillRect(0,T,M,x);for(let U=0;U<10;U++)s(E,(U*37+b*23)%M,T+8+U*7%16,14,"rgba(69,26,3,0.08)","rgba(69,26,3,0)")}},1,1),r=Bt(256,(E,M)=>{let b=M/8;for(let T=0;T<8;T++){let I=E.createLinearGradient(T*b,0,(T+1)*b,0),U=T%2===0?"#dc2626":"#fef3c7",z=T%2===0?"#b91c1c":"#fde68a";I.addColorStop(0,z),I.addColorStop(.5,U),I.addColorStop(1,z),E.fillStyle=I,E.fillRect(T*b,0,b+1,M)}},1,1),a=Bt(128,(E,M)=>{E.fillStyle="#ffffff",E.fillRect(0,0,M,M);for(let x=0;x<M;x+=20){let b=E.createLinearGradient(0,x,0,x+20);b.addColorStop(0,"rgba(0,0,0,0.14)"),b.addColorStop(.5,"rgba(0,0,0,0)"),b.addColorStop(1,"rgba(0,0,0,0.14)"),E.fillStyle=b,E.fillRect(0,x,M,20)}for(let x=0;x<40;x++)s(E,x*37%M,x*53%M,6,"rgba(0,0,0,0.08)","rgba(0,0,0,0)")},1,1),o=Bt(256,(E,M)=>{let x=E.createLinearGradient(0,0,0,M);x.addColorStop(0,"#d6c5b8"),x.addColorStop(.6,"#c2ac9b"),x.addColorStop(1,"#a68e7c"),E.fillStyle=x,E.fillRect(0,0,M,M);for(let b=0;b<M;b+=64)E.fillStyle="rgba(80,60,45,0.12)",E.fillRect(b,0,2,M);for(let b=0;b<40;b++)s(E,b*41%M,b*67%M,18,"rgba(255,248,242,0.1)","rgba(255,248,242,0)")},1,1),l=Bt(128,(E,M)=>{E.fillStyle="#ffffff",E.fillRect(0,0,M,M);for(let x=0;x<55;x++){let b=(Math.sin(x*19.1)*19283.7%1+1)%1*M,T=(Math.sin(x*47.7)*43758.5%1+1)%1*M;s(E,b,T,14,x%2===0?"rgba(0,0,0,0.06)":"rgba(255,255,255,0.18)","rgba(255,255,255,0)")}},1,1),c=Bt(128,(E,M)=>{E.fillStyle="#ffffff",E.fillRect(0,0,M,M);for(let x=0;x<65;x++){let b=(Math.sin(x*23.1)*19283.7%1+1)%1*M,T=(Math.sin(x*61.7)*43758.5%1+1)%1*M;s(E,b,T,12,x%2===0?"rgba(0,0,0,0.07)":"rgba(255,255,255,0.14)","rgba(255,255,255,0)")}},1,1),h=Bt(128,(E,M)=>{E.fillStyle="#f8fafc",E.fillRect(0,0,M,M),[[26,30,22],[90,38,24],[54,88,25],[108,98,17]].forEach(([b,T,I])=>{s(E,b,T,I,"rgba(30,41,59,0.94)","rgba(30,41,59,0)")})},1,1),u=Bt(128,(E,M)=>{E.clearRect(0,0,M,M);let x=E.createRadialGradient(M*.5,M*.72,4,M*.5,M*.52,M*.48);x.addColorStop(0,"rgba(255,255,235,1)"),x.addColorStop(.32,"rgba(253,224,71,0.92)"),x.addColorStop(.62,"rgba(249,115,22,0.58)"),x.addColorStop(.88,"rgba(239,68,68,0.14)"),x.addColorStop(1,"rgba(239,68,68,0)"),E.fillStyle=x,E.fillRect(0,0,M,M)},1,1),d=Bt(128,(E,M)=>{E.fillStyle="#6d3b1a",E.fillRect(0,0,M,M);for(let x=0;x<M;x+=12){let b=E.createLinearGradient(x,0,x+12,0);b.addColorStop(0,"rgba(30,15,5,0.22)"),b.addColorStop(.5,"rgba(180,110,60,0.12)"),b.addColorStop(1,"rgba(30,15,5,0.22)"),E.fillStyle=b,E.fillRect(x,0,12,M)}},1,1),p=Bt(128,(E,M)=>{E.fillStyle="#ffffff",E.fillRect(0,0,M,M);for(let x=0;x<70;x++){let b=(Math.sin(x*15.7)*29182.3%1+1)%1*M,T=(Math.sin(x*49.3)*18293.7%1+1)%1*M;s(E,b,T,16,x%2===0?"rgba(20,83,45,0.2)":"rgba(134,239,172,0.18)","rgba(255,255,255,0)")}},1,1),f=Bt(128,(E,M)=>{let x=E.createLinearGradient(0,0,M,M);x.addColorStop(0,"#d4dce6"),x.addColorStop(.5,"#eef2f6"),x.addColorStop(1,"#bfc9d6"),E.fillStyle=x,E.fillRect(0,0,M,M);for(let b=0;b<M;b+=2)E.fillStyle=b%4===0?"rgba(255,255,255,0.12)":"rgba(30,41,59,0.07)",E.fillRect(0,b,M,1)},1,1),g=Bt(128,(E,M)=>{let x=E.createLinearGradient(0,0,0,M);x.addColorStop(0,"#ffffff"),x.addColorStop(1,"#e2e8f0"),E.fillStyle=x,E.fillRect(0,0,M,M);for(let b=0;b<160;b++){let T=(Math.sin(b*31.7)*19283.7%1+1)%1*M,I=(Math.sin(b*73.1)*43758.5%1+1)%1*M;E.fillStyle=b%2===0?"rgba(255,255,255,0.12)":"rgba(15,23,42,0.09)",E.fillRect(T,I,2,2)}},1,1),m=Bt(256,(E,M)=>{E.fillStyle="#e3b57c",E.fillRect(0,0,M,M);let x=8,b=M/x;for(let T=0;T<x;T++){let I=T*b,U=E.createLinearGradient(0,I,0,I+b);U.addColorStop(0,"rgba(120,53,15,0.18)"),U.addColorStop(.14,T%2===0?"rgba(254,243,199,0.16)":"rgba(217,119,6,0.08)"),U.addColorStop(.88,"rgba(0,0,0,0)"),U.addColorStop(1,"rgba(92,45,14,0.24)"),E.fillStyle=U,E.fillRect(0,I,M,b);for(let z=0;z<6;z++)E.fillStyle="rgba(120,53,15,0.12)",E.fillRect((z*43+T*29)%(M-18),I+b*.45,16,1.5)}},1,1),_=Bt(128,(E,M)=>{E.fillStyle="#262c36",E.fillRect(0,0,M,M);for(let x=0;x<220;x++){let b=(Math.sin(x*17.3)*29182.3%1+1)%1*M,T=(Math.sin(x*53.9)*18293.7%1+1)%1*M;E.fillStyle=x%2===0?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.18)",E.fillRect(b,T,2,2)}},1,1),y=Bt(128,(E,M)=>{E.fillStyle="#54ccf6",E.fillRect(0,0,M,M);for(let x=0;x<16;x++)E.fillStyle=x%2===0?"rgba(255,255,255,0.34)":"rgba(224,242,254,0.22)",E.fillRect(x*19%(M-8),x*23%M,5,24)},1,2),v=Bt(128,(E,M)=>{E.fillStyle="#54ccf6",E.fillRect(0,0,M,M);for(let x=0;x<24;x++){let b=(Math.sin(x*17.1)*19283.7%1+1)%1*M,T=(Math.sin(x*43.3)*43758.5%1+1)%1*M;s(E,b,T,12+x%8,"rgba(255,255,255,0.16)","rgba(255,255,255,0)")}},1,1);return{grass:t,rock:n,wood:i,awning:r,soil:a,tent:o,feather:l,fur:c,cowSpots:h,flame:u,bark:d,foliage:p,metalBrushed:f,enamelCoat:g,bambooTop:m,castIron:_,water:y,poolWater:v}})(),kp=(()=>{let s=new Uint8Array([122,168,216,255]),e=new ma(s,4,1,Uh);return e.minFilter=en,e.magFilter=en,e.needsUpdate=!0,e})();function de(s,e=.82,t=.06,n={}){if(t>=.38||n.transparent)return new $t({color:s,roughness:e,metalness:t,flatShading:!1,...n});let i={...n};return delete i.roughness,delete i.metalness,new wa({color:s,gradientMap:kp,...i})}function Gp(s,e=1.035,t=2498870){if(!s||!s.geometry)return s;let n=new A(s.geometry,new jt({color:t,side:Xt}));return n.scale.setScalar(e),s.add(n),s}var Gl=new Map;function Fp(s){if(!Gl.has(s)){let n=document.createElement("canvas");n.width=128,n.height=128;let i=n.getContext("2d");i.fillStyle="rgba(15, 23, 42, 0.78)",i.beginPath(),i.arc(64,58,44,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255, 255, 255, 0.75)",i.lineWidth=4,i.stroke(),i.beginPath(),i.moveTo(52,98),i.lineTo(64,118),i.lineTo(76,98),i.closePath(),i.fill(),i.font="54px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(s,64,60);let r=new Li(n);r.colorSpace=bt,Gl.set(s,r)}let e=new js({map:Gl.get(s),transparent:!0,depthTest:!1}),t=new pa(e);return t.scale.set(.46,.46,1),t}function zp(s,e){let t=Mt[s]||Mt.chicken,n=new Le,i=s==="chicken"||s==="duck",r=i?Ge.feather:s==="cow"?Ge.cowSpots:Ge.fur,a=de(s==="cow"?16777215:t.bodyColor,.74,.04,{map:r}),o=de(t.accentColor,.65,.05),l=de(1777192,.2),c=null,h=null;if(i){let u=new A(new wt(.28,0),a);u.scale.set(.95,.88,1.2),u.position.y=.28,u.castShadow=!0,n.add(u);for(let g of[-1,1]){let m=new A(new ae(.08,.18,.34),a);m.position.set(g*.24,.3,-.02),m.rotation.z=g*-.18,m.rotation.x=.12,m.castShadow=!0,n.add(m);let _=new A(new Te(.025,.025,.14,5),o);_.position.set(g*.09,.07,.02),n.add(_)}let d=new A(new yt(.11,.22,5),a);d.position.set(0,.37,-.3),d.rotation.x=-.65,n.add(d),h=d,c=new Le,c.position.set(0,.44,.14),n.add(c);let p=new A(new wt(.18,0),a);if(p.position.set(0,.08,.03),p.castShadow=!0,c.add(p),s==="chicken"){let g=new A(new ae(.05,.1,.14),de(14427686,.6));g.position.set(0,.24,.03),c.add(g)}let f=new A(s==="duck"?new ae(.14,.05,.16):new yt(.05,.12,5),o);f.position.set(0,.06,.21),s==="chicken"&&(f.rotation.x=Math.PI/2),c.add(f);for(let g of[-1,1]){let m=new A(new ae(.036,.036,.036),l);m.position.set(g*.1,.11,.16),c.add(m)}}else{let u=new A(new ae(.48,.36,.68),a);if(u.position.y=.36,u.castShadow=!0,n.add(u),s==="sheep"){let g=de(16777215,.92,.02);[[0,.42,.05,.32],[-.18,.38,-.1,.24],[.18,.38,-.1,.24],[0,.4,-.24,.25],[0,.56,.35,.14]].forEach(([m,_,y,v])=>{let E=new A(new wt(v,1),g);E.position.set(m,_,y),E.castShadow=!0,n.add(E)})}c=new Le,c.position.set(0,.46,.28),n.add(c);let d=new A(new ae(.35,.32,.34),s==="sheep"?de(3359061,.8):a);d.position.set(0,.04,.14),d.castShadow=!0,c.add(d);let p=new A(new ae(.22,.14,.11),o);p.position.set(0,-.02,.32),c.add(p);for(let g of[-1,1]){let m=new A(new ae(.12,.08,.1),a);if(m.position.set(g*.21,.14,.1),m.rotation.z=g*-.35,c.add(m),s==="cow"){let y=new A(new yt(.04,.14,5),de(16708551,.5));y.position.set(g*.13,.25,.14),y.rotation.z=g*-.35,c.add(y)}let _=new A(new ae(.04,.04,.04),l);_.position.set(g*.1,.08,.31),c.add(_);for(let y of[-.2,.2]){let v=new A(new Te(.052,.046,.22,6),a);v.position.set(g*.15,.11,y),n.add(v);let E=new A(new Te(.05,.052,.05,6),o);E.position.set(g*.15,.025,y),n.add(E)}}let f=new A(new Te(.025,.018,.22,5),o);f.position.set(0,.4,-.38),f.rotation.x=.55,n.add(f),h=f}return n.userData={animalId:s,headGroup:c,tail:h},n.scale.setScalar(t.scale*(e?.92:.56)),n}var Oa=class{constructor(e,t,n,i={}){this.canvas=e,this.labelsContainer=t,this.store=n,this.callbacks=i,this.mode="island",this.clock=new Ca,this.elapsed=0,this.raycaster=new vs,this.pointer=new fe,this.plotMeshes=[],this.animalActors=[],this.flameParts=[],this.crystals=[],this.clouds=[],this.zoneLabels={},this.tentFurnMeshes={},this.activeFestival=nu(),this.festivalSkyLanterns=[],this.festivalPoints=null,this._initRenderer(),this._initLighting(),this._buildIslandScene(),this._buildTentInteriorScene(),this._buildLabels(),this._bindEvents(),this.applySkyMode(this.store.skyMode),this._updateCameraPose(),this.syncFromState(),this._animate()}_initRenderer(){this.scene=new ua,this.scene.background=new Ce(727340),this.scene.fog=new ha(13101307,36,98),this.camera=new Wt(40,window.innerWidth/window.innerHeight,.2,220),this.renderer=new Xs({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"});let e="ontouchstart"in window||navigator.maxTouchPoints>0;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.5:2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ll,this.renderer.toneMapping=Dl,this.renderer.toneMappingExposure=1.08,this._contextLost=!1,this.canvas.addEventListener("webglcontextlost",t=>{t.preventDefault(),this._contextLost=!0},!1),this.canvas.addEventListener("webglcontextrestored",()=>{this._contextLost=!1,this.applySkyMode(this.store.skyMode),this.syncFromState(),this._updateCameraPose(),this.renderer.render(this.scene,this.camera)},!1),this._fixedAzimuth=Math.PI/4,this._fixedPolar=Math.acos(.68/Math.hypot(.56,.68,.56)),this.controls=new Na(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.09,this.controls.enablePan=!0,this.controls.zoomSpeed=.9,this._applyControlsMode(!1)}_applyControlsMode(e){this.controls&&(e?(this.controls.enableRotate=!0,this.controls.minAzimuthAngle=-1/0,this.controls.maxAzimuthAngle=1/0,this.controls.minPolarAngle=Math.PI*.14,this.controls.maxPolarAngle=Math.PI*.65,this.controls.screenSpacePanning=!0,this.controls.panSpeed=.7,this.controls.rotateSpeed=.75,this.controls.mouseButtons={LEFT:nn.ROTATE,MIDDLE:nn.DOLLY,RIGHT:nn.PAN},this.controls.touches={ONE:fn.ROTATE,TWO:fn.DOLLY_PAN}):(this.controls.enableRotate=!0,this.controls.minAzimuthAngle=-1/0,this.controls.maxAzimuthAngle=1/0,this.controls.minPolarAngle=0,this.controls.maxPolarAngle=Math.PI/2,this.controls.screenSpacePanning=!1,this.controls.panSpeed=1.05,this.controls.rotateSpeed=.78,this.controls.mouseButtons={LEFT:nn.ROTATE,MIDDLE:nn.DOLLY,RIGHT:nn.PAN},this.controls.touches={ONE:fn.ROTATE,TWO:fn.DOLLY_PAN}))}_initLighting(){this.hemiLight=new Sa(6591981,727340,.94),this.scene.add(this.hemiLight),this.sunLight=new Aa(12244991,1.38),this.sunLight.position.set(12,22,12),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=65;let e=21;this.sunLight.shadow.camera.left=-e,this.sunLight.shadow.camera.right=e,this.sunLight.shadow.camera.top=e,this.sunLight.shadow.camera.bottom=-e,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.fireLight=new Ra(16747556,2.4,9),this.fireLight.position.set(.6,1.2,-7.2),this.scene.add(this.fireLight);let t=new at,n=[];for(let i=0;i<180;i++)n.push((Math.random()-.5)*90,8+Math.random()*35,(Math.random()-.5)*90);t.setAttribute("position",new Oe(n,3)),this.stars=new Pi(t,new ui({color:14870768,size:.22,transparent:!0,opacity:.75})),this.scene.add(this.stars)}_updateFogRange(){if(!this.scene.fog||!this.camera)return;let e=this.camera.position.length();this.scene.fog.near=e+11,this.scene.fog.far=e+68}applySkyMode(e){let t=e==="day";this.scene.background.setHex(t?8702965:1714762),this.scene.fog.color.setHex(t?13101307:2373724),this._updateFogRange(),this.hemiLight.color.setHex(t?16776171:8038133),this.hemiLight.groundColor.setHex(t?8040602:1516864),this.hemiLight.intensity=t?1.12:.85,this.sunLight.color.setHex(t?16773316:12901631),this.sunLight.intensity=t?1.75:1.3,this.stars&&(this.stars.visible=!t)}_updateCameraPose(){let e=window.innerWidth||1280,t=window.innerHeight||800,n=e/t;if(this.camera.aspect=n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.mode==="tent"){this.tentCtrl&&this.tentCtrl.resetCamera();return}let i=0,r=0,a=-.5,o=n<1?46:34;this.camera.position.set(i+o*.56,r+o*.68,a+o*.56),this.controls?(this.controls.target.set(i,r,a),this.controls.minDistance=16,this.controls.maxDistance=68,this.controls.update()):this.camera.lookAt(i,r,a),this._updateFogRange()}_buildIslandScene(){this.islandGroup=new Le,this.scene.add(this.islandGroup);let e=re=>1+.11*Math.sin(re*2+.4)+.08*Math.cos(re*3-.9)+.05*Math.sin(re*5+1.2),t=16.5,n=Math.atan2(5.4,8.2),r=t*e(n)-1.35,a=Math.cos(n)*r,o=Math.sin(n)*r,l=-2.1,c=t*e(l),h=Math.cos(l)*c,u=Math.sin(l)*c;this.airshipDockMeta={x:h,z:u,ang:l};let d=Ha.find(re=>re.id==="airship");d&&(d.pos.set(h+Math.cos(l)*3.5,.2,u+Math.sin(l)*3.5),d.labelY=8.8);let p=[{x:1.2,z:-11,rx:2.3,rz:2.3},{x:1.3,z:-7.2,rx:2.4,rz:1.6},{x:-2.4,z:-1.8,rx:2.9,rz:2.4},{x:2.4,z:-1.8,rx:2.9,rz:2.4},{x:0,z:5.2,rx:8.4,rz:3.8},{x:-2.8,z:-12.8,rx:2.2,rz:2},{x:h,z:u,rx:2.6,rz:2.2},{x:a,z:o,rx:1.8,rz:1.8},{x:-10.5,z:-4.5,rx:1.1,rz:1.1},{x:-10.5,z:1.5,rx:1.1,rz:1.1},{x:10.5,z:-3.2,rx:1.1,rz:1.1},{x:10.5,z:1.5,rx:1,rz:1},{x:7.8,z:11.4,rx:1.1,rz:1.1}],f=(re,D,$)=>{let V=$>.86?At.clamp((1-$)/.14,0,1):1;for(let me of p){let _e=Math.hypot((re-me.x)/me.rx,(D-me.z)/me.rz);_e<1.35&&(V*=At.clamp((_e-.85)/.5,0,1))}return V},g=48,m=14,_=4,y=[],v=[],E=[],M=[],x=new Ce(16777215),b=new Ce(16187368),T=new Ce(13823446),I=new Ce(7049054),U=new Ce(2972236),z=new Ce,P=(re,D,$,V)=>(y.push(re,D,$),v.push(re/32+.5,$/32+.5),E.push(V.r,V.g,V.b),y.length/3-1),N=(re,D,$=Math.hypot(re,D)/t)=>{let V=f(re,D,$);return(.24*Math.sin(re*.48+.5)*Math.cos(D*.45-.3)+.14*Math.sin((re+D)*.65)+.08*Math.cos((re-D)*.9))*V},H=P(0,0,0,x),Y=[];for(let re=1;re<=m;re++){Y.push(y.length/3);let D=re/m;for(let $=0;$<g;$++){let V=$/g*Math.PI*2,me=t*D*e(V),_e=Math.cos(V)*me,De=Math.sin(V)*me,Pe=N(_e,De,D),We=0,qe=Math.hypot(_e-a,De-o);qe<1.15&&(We=Math.cos(qe/1.15*(Math.PI*.5)),Pe-=.16*We),z.copy(x),Pe>.02?z.lerp(b,Math.min(1,Pe*2.5)):Pe<-.02&&We===0&&z.lerp(T,Math.min(1,-Pe*3)),We>0&&z.lerp(U,We*.7),P(_e,Pe,De,z)}}for(let re=0;re<g;re++){let D=(re+1)%g;M.push(H,Y[0]+D,Y[0]+re)}for(let re=0;re<m-1;re++){let D=Y[re],$=Y[re+1];for(let V=0;V<g;V++){let me=(V+1)%g;M.push(D+V,D+me,$+me),M.push(D+V,$+me,$+V)}}let oe=[];for(let re=0;re<=_;re++){oe.push(y.length/3);let D=re/_,$=At.lerp(1,.92,D);for(let V=0;V<g;V++){let me=V/g*Math.PI*2,_e=t*e(me)*$,De=Math.cos(me)*_e,Pe=Math.sin(me)*_e,We=.16*Math.sin(me*5+.7)+.1*Math.cos(me*9-.4)+.06*Math.sin(me*13+1.1),qe=-.82*D+We*D;z.copy(x).lerp(I,D),P(De,qe,Pe,z)}}for(let re=0;re<_;re++){let D=oe[re],$=oe[re+1];for(let V=0;V<g;V++){let me=(V+1)%g;M.push(D+V,$+me,D+me),M.push(D+V,$+V,$+me)}}let q=new at;q.setAttribute("position",new Oe(y,3)),q.setAttribute("uv",new Oe(v,2)),q.setAttribute("color",new Oe(E,3)),q.setIndex(M),q.computeVertexNormals();let B=new A(q,de(16777215,.88,.04,{map:Ge.grass,vertexColors:!0}));B.receiveShadow=!0,this.islandGroup.add(B);let k=[11187910,10135738,12635096],F=14,Z=new yt(t+.1,F,48,12),ve=Z.attributes.position,w=new Float32Array(ve.count*3),R=new C,X=new Ce(6589538),ne=new Ce(10137764),O=new Ce(12109524),se=new Ce(8294307),W=new Ce;for(let re=0;re<ve.count;re++){R.fromBufferAttribute(ve,re);let D=Math.hypot(R.x,R.z),$=1-At.clamp((R.y+F*.5)/F,0,1);if(D>.15){let V=Math.atan2(-R.z,R.x),me=1+(e(V)-1)*(.25+.75*$),_e=Math.atan2(R.z,R.x),De=1-Math.pow($,3)*.72,Pe=(Math.sin(_e*4+R.y*.45)*.58+Math.cos(_e*7-R.y*.6)*.28)*De,We=Math.sin(R.y*1.15+_e*2)*.32*Math.sin($*Math.PI),qe=Math.max(.42,me*((D+Pe+We)/D));R.x*=qe,R.z*=qe,ve.setXYZ(re,R.x,R.y,R.z)}$>.88?W.copy(ne).lerp(X,($-.88)/.12):$>.5?W.copy(O).lerp(ne,($-.5)/.38):W.copy(se).lerp(O,$/.5),w[re*3]=W.r,w[re*3+1]=W.g,w[re*3+2]=W.b}Z.setAttribute("color",new Rt(w,3)),Z.computeVertexNormals();let j=new A(Z,de(16777215,.92,.04,{map:Ge.rock,vertexColors:!0,emissive:3885662,emissiveIntensity:.28}));j.rotation.x=Math.PI,j.position.y=-7.18,j.castShadow=!0,j.receiveShadow=!1,this.islandGroup.add(j);for(let re=0;re<3;re++){let D=re/3*Math.PI*2+.5,$=new yt(1.25,3.6,12,4),V=new A($,de(k[(re+1)%3],.92,.04,{map:Ge.rock}));V.rotation.x=Math.PI+(re%2===0?.08:-.08),V.rotation.z=re%2===0?-.08:.08,V.position.set(Math.cos(D)*1.95,-12.6-re%2*.35,Math.sin(D)*1.95),this.islandGroup.add(V);let me=new A(new gs(.46+re%2*.16,1),de(k[re%3],.9,.04,{map:Ge.rock}));me.scale.set(1.15,.85,1),me.position.set(Math.cos(D+.6)*(4.8+re%2*1.4),-12.8-re%3*.5,Math.sin(D+.6)*(4.8+re%2*1.4)),this.islandGroup.add(me)}let K=de(3003583,.22,.3,{emissive:3003583,emissiveIntensity:.85});for(let re=0;re<8;re++){let D=re/8*Math.PI*2+.35,$=new A(new Ut(.9,0),K);$.scale.set(.62,1.7,.62);let V=re%2===0?10.6:7.4,me=re%2===0?-4.4:-7.6;$.position.set(Math.cos(D)*V,me,Math.sin(D)*V),$.rotation.set(Math.sin(D)*.45,D,Math.cos(D)*.45),this.islandGroup.add($),this.crystals.push($)}let he=[[-1,-11.6],[-4.8,-11.8],[-6.2,-12.4],[.9,-8.8],[.6,-5.6],[0,-4.6],[-2.4,1.2],[0,1.2],[2.4,1.2],[-2.4,2],[-2.4,2.7]],Q=[[2.4,1.2],[2.4,2],[2.4,2.7],[2.4,3.1]];this.getGrassHeight=N,this.pasturePathStones=[],this.secondPasturePathStones=[];let S=de(12240596,.88,.04,{map:Ge.rock}),le=(re,D,$)=>{let V=.4+$%2*.07,me=.56+$%2*.08,_e=new Te(V,me,.18,9,2),De=_e.attributes.position,Pe=new C;for(let st=0;st<De.count;st++){Pe.fromBufferAttribute(De,st);let sn=Math.hypot(Pe.x,Pe.z);if(sn>.05){let Gt=Math.atan2(Pe.z,Pe.x),L=1+.08*Math.sin(Gt*3+$*1.3)+.05*Math.cos(Gt*5-$);Pe.x*=L,Pe.z*=L}if(Pe.y>.05){let Gt=Math.min(1,sn/V);Pe.y+=.035*(1-Gt*Gt)}De.setXYZ(st,Pe.x,Pe.y,Pe.z)}_e.computeVertexNormals();let We=new A(_e,S),qe=N(re,D);return We.position.set(re,qe+.03,D),We.rotation.y=$*.85,We.castShadow=!0,We.receiveShadow=!0,We};he.forEach(([re,D],$)=>{let V=le(re,D,$);this.islandGroup.add(V),($===6||$===7)&&this.pasturePathStones.push(V)}),this.secondPasturePathGroup=new Le,Q.forEach(([re,D],$)=>{let V=le(re,D,30+$);this.secondPasturePathGroup.add(V),$>=2&&this.secondPasturePathStones.push(V)}),this.secondPasturePathGroup.visible=!1,this.islandGroup.add(this.secondPasturePathGroup),this.swayingFlora=[];let J=de(5021279,.86,.02),ie=de(6601332,.86,.02),ge=de(4164178,.9,.02),Ee=[16707722,16622767,16317180,14202110].map(re=>de(re,.68,.02)),Se=[],He=[...he,...Q],Re=(re,D)=>{let $=Math.atan2(D,re),V=Math.hypot(re,D);if(V<.8||V>15*e($))return!1;for(let me of p)if(Math.hypot((re-me.x)/(me.rx+.42),(D-me.z)/(me.rz+.42))<1)return!1;for(let[me,_e]of He)if(Math.hypot(re-me,D-_e)<.98)return!1;for(let[me,_e]of Se)if(Math.hypot(re-me,D-_e)<.68)return!1;return!0},Ae=new yt(.068,.34,4);Ae.translate(0,.16,0);let ke=new wt(.15,0),ct=new wt(.062,0);for(let re=0;re<750&&Se.length<96;re++){let D=Math.sin(re*12.9898+1.7)*43758.5453%1,$=Math.sin(re*78.233+3.1)*19283.13%1,V=((D+1)%1-.5)*32,me=(($+1)%1-.5)*32;if(!Re(V,me))continue;Se.push([V,me]);let _e=new Le,De=N(V,me);_e.position.set(V,De-.025,me);let Pe=.88+re%4*.16;_e.scale.setScalar(Pe);let We=new A(ke,ge);We.scale.set(1.45,.34,1.35),We.position.y=.02,_e.add(We);let qe=10+re%4;for(let st=0;st<qe;st++){let sn=st/qe*Math.PI*2+re*.37+st%2*.2,Gt=st%2===0,L=new A(Ae,st%3===0?ie:J),te=Gt?.09:.035,ce=Gt?.52+st%3*.08:.18+st%3*.06;L.position.set(Math.cos(sn)*te,0,Math.sin(sn)*te),L.rotation.order="YXZ",L.rotation.y=-sn,L.rotation.x=ce;let ye=Gt?.68+st%3*.14:.92+st%3*.18;L.scale.set(1+st%2*.25,ye,.72),_e.add(L)}if(re%3===0){let st=Ee[re%Ee.length],sn=Ee[(re+2)%Ee.length],Gt=4+re%3;for(let L=0;L<Gt;L++){let te=L/Gt*Math.PI*2+re*.7,ce=.06+L%2*.08,ye=.17+L%3*.065,ue=new A(Ae,J);ue.scale.set(.42,ye/.32,.42),ue.position.set(Math.cos(te)*ce,0,Math.sin(te)*ce),ue.rotation.z=Math.cos(te)*.12,ue.rotation.x=Math.sin(te)*.12;let be=new A(ct,L%3===0?sn:st),Be=.75+L%3*.22;be.scale.set(Be*1.15,Be*.62,Be*1.15),be.position.set(Math.cos(te)*(ce+.015),ye,Math.sin(te)*(ce+.015)),_e.add(ue,be)}}this.islandGroup.add(_e),this.swayingFlora.push({group:_e,phase:V*.45+me*.35+re*.2,amp:.075+re%3*.02})}[[-10.5,-4.5,.95],[-10.5,1.5,.88],[10.5,-3.2,.88],[10.5,1.5,.72],[7.8,11.4,.84]].forEach(([re,D,$])=>{let V=this._makePineTree();V.position.set(re,0,D),V.scale.setScalar($),this.islandGroup.add(V)});let Ne=new Le;Ne.position.set(a,0,o),Ne.rotation.y=Math.PI/2-n;let Ve=new A(new fs(.92,18),de(805486,.4,.05));Ve.rotation.x=-Math.PI/2,Ve.position.y=-.05,Ne.add(Ve);let qt=new A(new fs(.88,22),new jt({map:Ge.poolWater,transparent:!0,opacity:.92}));qt.rotation.x=-Math.PI/2,qt.position.y=.036,Ne.add(qt);let Pt=de(9741240,.9,.04,{map:Ge.rock});for(let re=0;re<8;re++){let D=re/7*Math.PI*1.38+Math.PI*.81,$=new A(new wt(.24+re%2*.08,0),Pt);$.position.set(Math.cos(D)*.95,.08,Math.sin(D)*.95),Ne.add($)}[-.46,.46].forEach(re=>{let D=new A(new wt(.22,0),Pt);D.scale.set(.95,.78,1.8),D.position.set(re,.05,1.12),Ne.add(D)});let G=[[.74,.037,.64],[.98,.037,.66],[1.26,.032,.7],[1.48,-.01,.72],[1.62,-.14,.74],[1.72,-.36,.74],[1.8,-.8,.75],[2.02,-5,.78]],we=[],Fe=[],$e=[],ee=0;for(let re=0;re<G.length;re++){let[D,$,V]=G[re];if(re>0){let[_e,De]=G[re-1];ee+=Math.hypot(D-_e,$-De)}let me=1-ee*.18;if(we.push(-V*.5,$,D,V*.5,$,D),Fe.push(0,me,1,me),re<G.length-1){let _e=re*2;$e.push(_e,_e+2,_e+1,_e+1,_e+2,_e+3)}}let xt=new at;xt.setAttribute("position",new Oe(we,3)),xt.setAttribute("uv",new Oe(Fe,2)),xt.setIndex($e),xt.computeVertexNormals();let pt=new jt({map:Ge.water,transparent:!0,opacity:.92,side:pi}),Et=new A(xt,pt);Ne.add(Et);let On=de(15792639,.9,0,{transparent:!0,opacity:.85});for(let re=0;re<4;re++){let D=new A(new wt(.28+re%2*.1,1),On);D.position.set((re-1.5)*.24,-5,2.04+re%2*.12),D.scale.set(1.15,.62,1.05),Ne.add(D)}this.islandGroup.add(Ne),[[-4.8,-1.9,8.7,-.35],[3,-2.05,8.6,.3],[4.5,-2.35,7.6,.55]].forEach(([re,D,$,V],me)=>{let _e=new A(new Ut(.52,0),K);_e.scale.set(.62,1.7,.62),_e.position.set(re,D,$),_e.rotation.set(.35,V,(me%2===0?1:-1)*.25),this.islandGroup.add(_e),this.crystals.push(_e)});let gn=de(16775920,.95),kt=de(14675196,.95);for(let re=0;re<22;re++){let D=new Le,$=4+re%2;for(let _e=0;_e<$;_e++){let De=new A(new wt(1.35+_e%3*.42,1),_e===0?kt:gn);De.position.set((_e-$*.5)*1.15,_e%2*.32-(_e===0?.35:0),(_e*37%3-1)*.55),De.scale.set(1.45,.62,1.15),D.add(De)}let V=re/22*Math.PI*2,me=15.2+re%4*5.2;D.position.set(Math.cos(V)*me,-3.2-re%3*1.35,Math.sin(V)*me),D.userData={angle:V,dist:me,speed:.015+re%3*.008},this.scene.add(D),this.clouds.push(D)}this.zoneHitMeshes=[],this._buildTentZone(),this._buildFarmZone(),this._buildCampfireZone(),this._buildAnimalZone(),this._buildMerchantZone(),this._buildAirshipDockZone(),this._buildDistantIslands(),this._buildFestivalScenery()}_buildDistantIslands(){this.distantIslands=[],this.distantSpinners=[];let e=(z,P,N,H=3.2,Y=3.8,oe=.5)=>{let q=new Le,B=Q=>1+.13*Math.sin(Q*2+oe)+.09*Math.cos(Q*3-oe*1.4)+.05*Math.sin(Q*5+oe*.7),k=new Te(H,H*1.05,.42,24,2),F=k.attributes.position,Z=new C;for(let Q=0;Q<F.count;Q++){if(Z.fromBufferAttribute(F,Q),Math.hypot(Z.x,Z.z)>.2){let S=B(Math.atan2(Z.z,Z.x));Z.x*=S,Z.z*=S}F.setXYZ(Q,Z.x,Z.y,Z.z)}k.computeVertexNormals();let ve=new A(k,de(z,.88,.04,{map:Ge.grass}));ve.position.y=-.2,q.add(ve);let w=new yt(H*.98,Y,24,6),R=w.attributes.position,X=new Float32Array(R.count*3),ne=new C,O=new Ce(P).lerp(new Ce(11583183),.35),se=new Ce(P).lerp(new Ce(8096670),.35),W=new Ce;for(let Q=0;Q<R.count;Q++){ne.fromBufferAttribute(R,Q);let S=Math.atan2(ne.z,ne.x),le=At.clamp((ne.y+Y*.5)/Y,0,1),J=1+Math.sin(S*4+le*3.5+oe)*.09*(1-le*.4),ie=B(S);ne.x*=ie*J,ne.z*=ie*J,R.setXYZ(Q,ne.x,ne.y,ne.z),W.copy(se).lerp(O,le),X[Q*3]=W.r,X[Q*3+1]=W.g,X[Q*3+2]=W.b}w.setAttribute("color",new Rt(X,3)),w.computeVertexNormals();let j=new A(w,de(16777215,.92,.04,{map:Ge.rock,vertexColors:!0,emissive:3885662,emissiveIntensity:.28}));j.rotation.x=Math.PI,j.position.y=-.38-Y*.5,q.add(j);let K=de(N,.22,.25,{emissive:N,emissiveIntensity:1.05});for(let Q=0;Q<3;Q++){let S=Q/3*Math.PI*2+oe,le=new A(new Ut(.32,0),K);le.scale.set(.58,1.55,.58),le.rotation.z=Q%2===0?.25:-.25,le.position.set(Math.cos(S)*H*.65,-1.35-Q%2*.35,Math.sin(S)*H*.65),q.add(le)}let he=de(P,.92,.04,{map:Ge.rock});for(let Q=0;Q<3;Q++){let S=Q/3*Math.PI*2+oe+.9,le=new A(new wt(.28+Q%2*.12,0),he);le.scale.set(1.1,.75,.95),le.position.set(Math.cos(S)*(H+.85),-.9-Q*.45,Math.sin(S)*(H+.85)),q.add(le)}return q},t=e(3436620,4674921,3003583,3.2,3.8,.4),n=new A(new ae(1.75,.12,1.45),de(9263922,.88,.04,{map:Ge.wood}));n.position.set(-.55,.06,-.25);let i=new A(new ae(1.35,.88,1.05),de(10186051,.85,.04,{map:Ge.wood}));i.position.set(-.55,.52,-.25);let r=new A(new yt(1.12,.78,4),de(3359061,.82));r.rotation.y=Math.PI/4,r.position.set(-.55,1.32,-.25);let a=de(16707722,.2,.1,{emissive:16498468,emissiveIntensity:1.3}),o=new A(new ae(.32,.3,.06),a);o.position.set(-.55,.56,.28),t.add(n,i,r,o);let l=this._makePineTree();l.scale.setScalar(.46),l.position.set(-1.65,0,.85);let c=this._makePineTree();c.scale.setScalar(.36),c.position.set(.35,0,-1.35),t.add(l,c);let h=new Le;h.position.set(1.05,0,.55);let u=new A(new Ut(.34,0),de(3718648,.2,.25,{emissive:3003583,emissiveIntensity:1.35}));u.position.y=.82;let d=new A(new Sn(.56,.035,6,18),de(3003583,.2,.3,{emissive:3003583,emissiveIntensity:.9}));d.rotation.x=Math.PI/2,d.position.y=.82,h.add(u,d),this.distantSpinners.push({mesh:u,speed:.9});for(let z=0;z<5;z++){let P=z/5*Math.PI*2,N=new A(new ae(.16,.48+z%2*.16,.16),de(6583435,.9));N.position.set(Math.cos(P)*.85,.24,Math.sin(P)*.85),N.rotation.y=-P,h.add(N)}t.add(h),t.position.set(6.2,2.2,-34),t.userData={baseY:2.2,phase:.3},this.islandGroup.add(t),this.distantIslands.push(t);let p=e(5781052,3879738,16347926,3.4,4.1,1.8),f=de(4674921,.88,.05),g=new A(new ae(3.2,.18,1.9),f);g.position.set(0,.09,0);let m=new A(new ae(2.6,.16,1.35),f);m.position.set(0,.26,0),p.add(g,m);let _=de(12131356,.6,.18),y=de(16498468,.28,.65,{emissive:14251782,emissiveIntensity:.65});for(let z of[-.95,.95]){let P=new A(new Te(.34,.38,.26,8),f);P.position.set(z,.45,0);let N=new A(new Te(.21,.26,2.25,10),_);N.position.set(z,1.55,0);let H=new A(new Ut(.28,0),y);H.position.set(z,2.82,0);let Y=new A(new vt(.14,8,8),de(16707722,.2,.1,{emissive:16347926,emissiveIntensity:1.4}));Y.position.set(z*.65,1.82,.22),p.add(P,N,H,Y)}let v=new A(new ae(2.55,.2,.38),_);v.position.set(0,2.15,0);let E=new A(new ae(2.95,.22,.48),y);E.position.set(0,2.52,0);let M=new A(new Ut(.28,1),y);M.position.set(0,1.48,0),this.distantSpinners.push({mesh:M,speed:1.1}),p.add(v,E,M),p.position.set(11.8,0,-24),p.rotation.y=-.35,p.userData={baseY:0,phase:1.9},this.islandGroup.add(p),this.distantIslands.push(p);let x=e(3029838,2568255,11032055,3.6,4.5,3.1),b=de(4148320,.88,.08),T=de(12616956,.2,.2,{emissive:11032055,emissiveIntensity:1.3});for(let z=0;z<4;z++){let P=z/4*Math.PI*2+.35,N=Math.cos(P)*1.45,H=Math.sin(P)*1.45,Y=1.7+z%2*.45,oe=new A(new Te(.12,.28,Y,4),b);oe.position.set(N,Y*.5,H),oe.rotation.y=P+Math.PI/4,oe.rotation.z=z%2===0?.06:-.06;let q=new A(new ae(.32,.1,.32),T);q.position.set(N,Y*.58,H),q.rotation.y=P,x.add(oe,q)}let I=new A(new Sn(.75,.06,8,22),de(11032055,.2,.25,{emissive:12616956,emissiveIntensity:1.3}));I.position.set(0,1.15,0),this.distantSpinners.push({mesh:I,speed:.7}),x.add(I);let U=de(13358561,.95,0,{transparent:!0,opacity:.24,depthWrite:!1});for(let z=0;z<6;z++){let P=z/6*Math.PI*2,N=new A(new wt(1.1,1),U);N.scale.set(1.85,.32,1.45),N.position.set(Math.cos(P)*2.25,.1+z%2*.22,Math.sin(P)*2.25),x.add(N)}x.position.set(13.5,2.6,-46),x.userData={baseY:2.6,phase:3.4},this.islandGroup.add(x),this.distantIslands.push(x)}_makePineTree(){let e=this.activeFestival?this.activeFestival.id:null,t=new Le,n=new A(new Te(.13,.24,.95,10),de(10115890,.9,.04,{map:Ge.bark}));n.position.y=.48,n.castShadow=!0,t.add(n);let i=new gs(1,2),r=i.attributes.position,a=new Float32Array(r.count*3),o=new C,l=new Ce(e==="halloween"?3874130:e==="christmas"?1723702:2381888),c=new Ce(e==="halloween"?12730636:e==="christmas"?3046741:5024121),h=new Ce(15857145),u=new Ce;for(let p=0;p<r.count;p++){o.fromBufferAttribute(r,p);let f=At.clamp((o.y+1)*.5,0,1),g=1.15-f*.88,m=1+Math.sin(Math.atan2(o.z,o.x)*4+f*3)*.08;o.x*=g*m,o.z*=g*m,o.y=(o.y+.5)*1.35+.55,r.setXYZ(p,o.x,o.y,o.z),u.copy(l).lerp(c,f),e==="christmas"&&f>.68&&u.lerp(h,(f-.68)/.32*.72),a[p*3]=u.r,a[p*3+1]=u.g,a[p*3+2]=u.b}i.setAttribute("color",new Rt(a,3)),i.computeVertexNormals();let d=new A(i,de(16777215,.86,.03,{map:Ge.foliage,vertexColors:!0}));if(d.castShadow=!0,d.receiveShadow=!0,Gp(d,1.032,1914152),t.add(d),e==="christmas"){let p=new $t({color:16638023,emissive:16096779,emissiveIntensity:.9,roughness:.25,metalness:.5}),f=new A(new Ut(.22,0),p);f.position.y=2.66,f.scale.set(1,1.2,.5),t.add(f);let g=[15680580,16498468,3718648,16020150];for(let m=0;m<8;m++){let _=.22+m/7*.56,y=m*2.35,v=(1.15-_*.88)*1.02,E=(_*2-.5)*1.35+.55,M=g[m%g.length],x=new A(new vt(.095,8,8),new $t({color:M,emissive:M,emissiveIntensity:.55,roughness:.22,metalness:.35}));x.position.set(Math.cos(y)*v,E,Math.sin(y)*v),t.add(x)}}else if(e==="lunar_new_year"){let p=new $t({color:14427686,emissive:15680580,emissiveIntensity:.7,roughness:.35});for(let f=0;f<4;f++){let g=.28+f%2*.22,m=f*(Math.PI*.5)+.4,_=(1.15-g*.88)*1.06,y=(g*2-.5)*1.35+.55,v=new A(new vt(.11,8,8),p);v.scale.set(1,1.25,1),v.position.set(Math.cos(m)*_,y,Math.sin(m)*_),t.add(v)}}return t}_buildFestivalScenery(){if(!this.activeFestival)return;let e=this.activeFestival.id,t=new Le;this.islandGroup.add(t);let n=this.airshipDockMeta||{x:-7.1,z:-12.1},i=[{x:-4.8,z:-4.4,rx:2.7,rz:2.7},{x:2.7,z:-2.9,rx:3.2,rz:2.7},{x:3.38,z:-6.64,rx:3.2,rz:2.7},{x:.35,z:2.25,rx:2.5,rz:1.9},{x:-6.3,z:4.1,rx:5.1,rz:4.3},{x:3.2,z:9.5,rx:5.1,rz:4.3},{x:-3.2,z:-14.9,rx:2.5,rz:2.2},{x:n.x,z:n.z,rx:2.9,rz:2.5},{x:-11.8,z:-.6,rx:1.5,rz:1.5},{x:-2.6,z:-8.8,rx:1.5,rz:1.5},{x:8.2,z:-1.2,rx:1.5,rz:1.5},{x:9,z:1.4,rx:1.4,rz:1.4},{x:8.8,z:8.2,rx:1.5,rz:1.5}],r=(a,o)=>{if(Math.hypot(a,o)>12.6)return!1;for(let l of i)if(Math.hypot((a-l.x)/l.rx,(o-l.z)/l.rz)<1)return!1;return!0};if(e==="christmas"){let o=new Float32Array(630),l=new Float32Array(210);for(let f=0;f<210;f++)o[f*3]=(Math.random()-.5)*32,o[f*3+1]=-2+Math.random()*18,o[f*3+2]=-18+Math.random()*30,l[f]=1.1+Math.random()*1.4;let c=new at;c.setAttribute("position",new Rt(o,3));let h=new ui({color:16777215,size:.28,transparent:!0,opacity:.88,depthWrite:!1});this.festivalPoints=new Pi(c,h),this.festivalPoints.userData={mode:"fall",speeds:l,count:210},this.scene.add(this.festivalPoints);let u=(f,g,m,_=1)=>{if(!r(f,g))return;let y=new Le,v=de(16317180,.85,.02),E=new A(new vt(.42,12,10),v);E.position.y=.36,E.castShadow=!0;let M=new A(new vt(.28,12,10),v);M.position.y=.88,M.castShadow=!0;let x=new A(new Sn(.24,.06,6,12),de(15680580,.7));x.rotation.x=Math.PI*.5,x.position.y=.66;let b=new A(new yt(.05,.22,6),de(16347926,.6));b.rotation.x=Math.PI*.5,b.position.set(0,.88,.31);let T=new A(new Te(.28,.28,.04,12),de(1976635,.7));T.position.y=1.12;let I=new A(new Te(.18,.2,.26,12),de(1976635,.7));I.position.y=1.26,y.add(E,M,x,b,T,I),y.position.set(f,.02,g),y.rotation.y=m,y.scale.setScalar(_),t.add(y)};u(-1.3,-1.4,.35,1),u(5.4,2.3,-.55,.92),[{x:-1.85,z:-1.85,s:.4,box:15680580,rib:16638023,r:.3},{x:-.78,z:-1.95,s:.32,box:2450411,rib:16317180,r:-.4},{x:-1.35,z:-5.8,s:.42,box:1096065,rib:16707722,r:.6},{x:-1.85,z:-5.5,s:.3,box:15680580,rib:16317180,r:-.2},{x:.4,z:-10.4,s:.44,box:2450411,rib:16638023,r:.45},{x:.95,z:-10.1,s:.32,box:16096779,rib:16777215,r:-.5}].forEach(f=>{if(!r(f.x,f.z))return;let g=new Le,m=new A(new ae(f.s,f.s*.85,f.s),de(f.box,.5,.1));m.position.y=f.s*.425,m.castShadow=!0;let _=new A(new ae(f.s*1.05,f.s*.88,f.s*.18),de(f.rib,.35,.25));_.position.y=f.s*.425;let y=new A(new ae(f.s*.18,f.s*.88,f.s*1.05),de(f.rib,.35,.25));y.position.y=f.s*.425,g.add(m,_,y),g.position.set(f.x,.02,f.z),g.rotation.y=f.r,t.add(g)});let p=(f,g)=>{if(!r(f,g))return;let m=new Le,_=new A(new Te(.06,.08,1.5,8),de(16777215,.5));_.position.y=.75,_.castShadow=!0;let y=new A(new Te(.065,.065,.35,8),de(15680580,.5));y.position.y=.95;let v=new A(new Te(.068,.068,.28,8),de(15680580,.5));v.position.y=.42;let E=new A(new vt(.17,10,8),new $t({color:16707722,emissive:16498468,emissiveIntensity:1,roughness:.25}));E.position.y=1.62,m.add(_,y,v,E),m.position.set(f,.02,g),t.add(m)};p(-8.4,-5.6),p(6.4,4.4),p(-4.2,10.6)}else if(e==="lunar_new_year"){let o=new Float32Array(420),l=new Float32Array(140);for(let f=0;f<140;f++)o[f*3]=(Math.random()-.5)*30,o[f*3+1]=-1+Math.random()*16,o[f*3+2]=-17+Math.random()*28,l[f]=.7+Math.random()*.9;let c=new at;c.setAttribute("position",new Rt(o,3));let h=new ui({color:16498468,size:.25,transparent:!0,opacity:.85,depthWrite:!1});this.festivalPoints=new Pi(c,h),this.festivalPoints.userData={mode:"fall",speeds:l,count:140},this.scene.add(this.festivalPoints);let u=de(10033947,.75),d=new $t({color:14427686,emissive:15680580,emissiveIntensity:.85,roughness:.35}),p=de(16498468,.4,.4);[[-1.3,-1.6],[5.3,2.2],[-8.4,-5.6],[-4.2,10.6],[.4,-10.4]].forEach(([f,g])=>{if(!r(f,g))return;let m=new Le,_=new A(new Te(.06,.08,1.65,8),u);_.position.y=.825,_.castShadow=!0;let y=new A(new vt(.22,10,8),d);y.scale.set(1.05,1.25,1.05),y.position.y=1.75;let v=new A(new Te(.14,.14,.06,8),p);v.position.y=2.02,m.add(_,y,v),m.position.set(f,.02,g),t.add(m)})}else if(e==="halloween"){let o=new Float32Array(330),l=new Float32Array(110);for(let p=0;p<110;p++)o[p*3]=(Math.random()-.5)*28,o[p*3+1]=-1+Math.random()*14,o[p*3+2]=-16+Math.random()*26,l[p]=.6+Math.random()*.8;let c=new at;c.setAttribute("position",new Rt(o,3));let h=new ui({color:12616956,size:.26,transparent:!0,opacity:.82,depthWrite:!1});this.festivalPoints=new Pi(c,h),this.festivalPoints.userData={mode:"rise",speeds:l,count:110},this.scene.add(this.festivalPoints);let u=new $t({color:15357964,emissive:16347926,emissiveIntensity:.55,roughness:.55}),d=de(1467700,.85);[[-1.3,-1.6],[5.3,2.2],[-8.4,-5.6],[-1.4,-5.8],[-4.2,10.6],[.4,-10.4]].forEach(([p,f])=>{if(!r(p,f))return;let g=new Le,m=new A(new vt(.32,10,8),u);m.scale.set(1.15,.82,1.15),m.position.y=.24,m.castShadow=!0;let _=new A(new Te(.035,.055,.16,6),d);_.position.y=.5,g.add(m,_),g.position.set(p,.02,f),t.add(g)})}else if(e==="mid_autumn"){let a=new $t({color:16498468,emissive:16347926,emissiveIntensity:.95,roughness:.4});for(let c=0;c<12;c++){let h=new A(new Te(.2,.14,.34,6),a);h.position.set((Math.random()-.5)*24,1+Math.random()*14,-14+Math.random()*22),h.userData={speed:.55+Math.random()*.5,phase:Math.random()*Math.PI*2,baseX:h.position.x},this.scene.add(h),this.festivalSkyLanterns.push(h)}let o=de(16317180,.85),l=new $t({color:16707722,emissive:16638023,emissiveIntensity:.8,roughness:.3});[[-1.3,-1.6],[5.3,2.2],[-4.2,10.6]].forEach(([c,h])=>{if(!r(c,h))return;let u=new Le,d=new A(new vt(.24,10,8),o);d.position.y=.2;let p=new A(new vt(.16,10,8),o);p.position.set(0,.42,.08);let f=new A(new Ys?new Te(.03,.04,.2,6):new Te(.03,.04,.2,6),o);f.position.set(-.06,.6,.06);let g=f.clone();g.position.x=.06;let m=new A(new vt(.18,10,8),l);m.position.set(.36,.18,.1),u.add(d,p,f,g,m),u.position.set(c,.02,h),t.add(u)})}}_registerHit(e,t,n={}){e.userData={zoneId:t,...n},this.zoneHitMeshes.push(e)}_buildTentZone(){let e=iu((t,n)=>this._registerHit(t,n));this.tentExteriors=e.levels,this.islandGroup.add(e.group)}_buildFarmZone(){let e=new Le;e.position.set(-2.4,0,-1.8),e.rotation.y=0;let t=new A(new ae(4.8,.14,3.8),de(10120002,.9,.04,{map:Ge.wood}));t.position.y=.04,t.receiveShadow=!0,e.add(t),this.plotMeshes=[];for(let m=0;m<12;m++){let _=m%4,y=Math.floor(m/4),v=(_-1.5)*1.1,E=(y-1)*1.1,M=new Le;M.position.set(v,.12,E);let x=new A(new ae(.95,.12,.95),de(7029800,.95,.02,{map:Ge.soil}));x.receiveShadow=!0,M.add(x);let b=new Le;b.position.y=.08,M.add(b),this._registerHit(x,"farm",{plotIndex:m}),e.add(M),this.plotMeshes.push({slotGroup:M,soil:x,cropHolder:b,index:m})}this.greenhouseGroup=new Le;let n=de(14870768,.36,.62,{map:Ge.metalBrushed}),i=new $t({color:11006928,transparent:!0,opacity:.18,roughness:.1,metalness:.15,depthWrite:!1,side:pi}),r=de(16710083,.2,.1,{emissive:16638023,emissiveIntensity:.9}),a=1.62,o=2.28,l=2.36,c=1.86;[-l,0,l].forEach(m=>{[-c,c].forEach(v=>{let E=new A(new ae(.08,a-.1,.08),n);E.position.set(m,(a+.1)*.5,v),E.castShadow=!0,this.greenhouseGroup.add(E)});let _=Math.hypot(c,o-a),y=Math.atan2(o-a,c);[-1,1].forEach(v=>{let E=new A(new ae(.06,.06,_),n);E.position.set(m,(a+o)*.5,v*c*.5),E.rotation.x=-v*y,this.greenhouseGroup.add(E)})});let h=new A(new ae(l*2+.1,.08,.08),n);h.position.set(0,o,0),this.greenhouseGroup.add(h);let u=new A(new ae(l*1.75,.04,.09),r);u.position.set(0,o-.06,0),this.greenhouseGroup.add(u),[-c,c].forEach(m=>{let _=new A(new ae(l*2+.08,.07,.07),n);_.position.set(0,a,m),this.greenhouseGroup.add(_)}),[-l,l].forEach(m=>{let _=new A(new ae(.07,.07,c*2),n);_.position.set(m,a,0),this.greenhouseGroup.add(_)});let d=Math.hypot(c,o-a),p=Math.atan2(o-a,c);[-1,1].forEach(m=>{let _=new A(new tn(l*2,d),i);_.position.set(0,(a+o)*.5,m*c*.5),_.rotation.x=Math.PI/2-m*p,this.greenhouseGroup.add(_)}),[-l,l].forEach(m=>{let _=new A(new tn(c*2,a-.12),i);_.position.set(m,(a+.12)*.5,0),_.rotation.y=Math.PI/2,this.greenhouseGroup.add(_)});let f=new A(new tn(l*2,a-.12),i);f.position.set(0,(a+.12)*.5,-c),this.greenhouseGroup.add(f),this.greenhouseGroup.visible=!1,e.add(this.greenhouseGroup),this.islandGroup.add(e),this.secondFarmGroup=new Le,this.secondFarmGroup.position.set(2.4,0,-1.8),this.secondFarmGroup.rotation.y=0;let g=new A(new ae(4.8,.14,3.8),de(10120002,.9,.04,{map:Ge.wood}));g.position.y=.04,g.receiveShadow=!0,this.secondFarmGroup.add(g);for(let m=0;m<12;m++){let _=m%4,y=Math.floor(m/4),v=(_-1.5)*1.1,E=(y-1)*1.1,M=new Le;M.position.set(v,.12,E);let x=new A(new ae(.95,.12,.95),de(7029800,.95,.02,{map:Ge.soil}));x.receiveShadow=!0,M.add(x);let b=new Le;b.position.y=.08,M.add(b),this._registerHit(x,"farm",{plotIndex:12+m}),this.secondFarmGroup.add(M),this.plotMeshes.push({slotGroup:M,soil:x,cropHolder:b,index:12+m})}this.secondGreenhouseGroup=this.greenhouseGroup.clone(),this.secondGreenhouseGroup.visible=!1,this.secondFarmGroup.add(this.secondGreenhouseGroup),this.secondFarmGroup.visible=!1,this.islandGroup.add(this.secondFarmGroup)}_buildCampfireZone(){let e=new Le;e.position.set(.6,0,-7.2);for(let B=0;B<7;B++){let k=B/7*Math.PI*2,F=new A(new wt(.2,0),de(9741240,.92,.05,{map:Ge.rock}));F.position.set(Math.cos(k)*.72,.13,Math.sin(k)*.72),F.castShadow=!0,e.add(F)}let t=de(7028257,.92,.04,{map:Ge.bark});for(let B=0;B<3;B++){let k=new A(new Te(.085,.1,1.1,6),t),F=B/3*Math.PI;k.position.set(Math.cos(F)*.05,.13+B*.02,Math.sin(F)*.05),k.rotation.z=Math.PI/2-.14,k.rotation.y=F,k.castShadow=!0,e.add(k)}let n=new A(new Te(.38,.44,.09,8),de(10033947,.8,0,{emissive:15680580,emissiveIntensity:1.15}));n.position.y=.07,e.add(n),this.flameParts=[];let i=new jt({map:Ge.flame,transparent:!0,opacity:.92,blending:Il,depthWrite:!1,side:pi});for(let B=0;B<3;B++){let k=new A(new tn(.95,1.18),i);k.position.set(0,.58,0),k.rotation.y=B/3*Math.PI,e.add(k),this.flameParts.push(k)}let r=new A(new vt(.18,12,10),new jt({color:16707722,transparent:!0,opacity:.72,blending:Il,depthWrite:!1}));r.scale.set(.85,1.45,.85),r.position.y=.38,e.add(r),this.flameParts.push(r),this.flameSparks=[];for(let B=0;B<4;B++){let k=new A(new Ut(.045,0),de(16707722,.2,0,{emissive:16498468,emissiveIntensity:1.8}));k.position.set((B-1.5)*.1,.6+B*.25,(B%2-.5)*.14),k.userData={baseX:k.position.x,baseZ:k.position.z,phase:B*1.6},e.add(k),this.flameSparks.push(k)}this.kitchenGroup=new Le,this.kitchenGroup.position.set(1.48,0,-.18);let a=de(14410990,.34,.72,{map:Ge.metalBrushed}),o=de(4674921,.42,.65,{map:Ge.metalBrushed}),l=de(5205842,.72,.12,{map:Ge.enamelCoat}),c=de(14074789,.74,.08,{map:Ge.enamelCoat}),h=de(16777215,.68,.04,{map:Ge.bambooTop}),u=de(16777215,.62,.45,{map:Ge.castIron}),d=de(1976635,.92,.02);[[-.62,-.34],[.62,-.34],[-.62,.34],[.62,.34]].forEach(([B,k])=>{let F=new A(new Te(.028,.028,.72,8),a);F.position.set(B,.36,k),F.castShadow=!0,this.kitchenGroup.add(F);let Z=new A(new Te(.04,.044,.05,8),d);Z.position.set(B,.025,k),this.kitchenGroup.add(Z)}),[-.62,.62].forEach(B=>{let k=new A(new ae(.026,.026,.76),o);k.position.set(B,.36,0),k.rotation.x=.62,this.kitchenGroup.add(k);let F=new A(new ae(.026,.026,.76),o);F.position.set(B,.36,0),F.rotation.x=-.62,this.kitchenGroup.add(F)});let f=new A(new ae(.64,.44,.62),l);f.position.set(-.28,.42,0),f.castShadow=!0,this.kitchenGroup.add(f);let g=new A(new ae(.54,.34,.03),c);g.position.set(-.28,.42,.315),this.kitchenGroup.add(g);let m=new A(new ae(.16,.03,.03),d);m.position.set(-.28,.5,.335),this.kitchenGroup.add(m);let _=new A(new ae(.52,.035,.58),o);_.position.set(.34,.24,0),this.kitchenGroup.add(_);let y=new A(new ae(.76,.06,.76),h);y.position.set(-.31,.73,0),y.castShadow=!0,y.receiveShadow=!0,this.kitchenGroup.add(y);let v=new A(new ae(.66,.08,.74),a);v.position.set(.36,.74,0),v.castShadow=!0,this.kitchenGroup.add(v);let E=new A(new ae(.42,.025,.34),de(16109737,.72,.03,{map:Ge.bambooTop}));E.position.set(-.32,.77,.06),this.kitchenGroup.add(E),[.2,.52].forEach(B=>{let k=new A(new Sn(.085,.016,6,14),de(3718648,.2,.1,{emissive:16347926,emissiveIntensity:.9}));k.rotation.x=Math.PI/2,k.position.set(B,.785,.02),this.kitchenGroup.add(k);let F=new A(new Sn(.125,.014,6,8),u);F.rotation.x=Math.PI/2,F.position.set(B,.805,.02),this.kitchenGroup.add(F);let Z=new A(new Te(.028,.028,.03,10),de(14251782,.35,.5));Z.rotation.x=Math.PI/2,Z.position.set(B,.74,.38),this.kitchenGroup.add(Z)});let M=new A(new ae(.66,.24,.025),l);M.position.set(.36,.89,-.35),this.kitchenGroup.add(M),[-.32,.32].forEach(B=>{let k=new A(new ae(.025,.24,.52),l);k.position.set(.36+B,.89,-.09),this.kitchenGroup.add(k)});let x=new A(new Te(.145,.13,.16,12),u);x.position.set(.2,.89,.02),x.castShadow=!0,this.kitchenGroup.add(x);let b=new A(new Te(.15,.15,.025,12),u);b.position.set(.2,.98,.02),this.kitchenGroup.add(b);let T=new A(new vt(.026,8,8),de(16498468,.28,.7));T.position.set(.2,1.01,.02),this.kitchenGroup.add(T);let I=new A(new Te(.13,.11,.05,12),u);I.position.set(.52,.835,.02),this.kitchenGroup.add(I);let U=new A(new ae(.03,.025,.22),h);U.position.set(.52,.845,.22),this.kitchenGroup.add(U);let z=new A(new Te(.02,.02,.82,8),a);z.position.set(-.62,1.14,-.32),this.kitchenGroup.add(z);let P=new A(new Te(.02,.02,.82,8),a);P.position.set(.02,1.14,-.32),this.kitchenGroup.add(P);let N=new A(new Te(.016,.016,.72,8),a);N.rotation.z=Math.PI/2,N.position.set(-.3,1.52,-.32),this.kitchenGroup.add(N),[-.44,-.28].forEach((B,k)=>{let F=new A(new Te(.008,.008,.2,6),a);F.position.set(B,1.4,-.32),this.kitchenGroup.add(F);let Z=k===0?new A(new vt(.032,8,6),a):new A(new ae(.055,.07,.012),a);Z.position.set(B,1.29,-.32),this.kitchenGroup.add(Z)});let H=new A(new yt(.08,.06,8),l);H.position.set(-.08,1.43,-.32),this.kitchenGroup.add(H);let Y=new A(new Te(.048,.042,.1,8),de(16707722,.2,.1,{emissive:16498468,emissiveIntensity:1.4}));Y.position.set(-.08,1.36,-.32),this.kitchenGroup.add(Y);let oe=new A(new ae(1.5,1.5,.9),new jt({visible:!1}));oe.position.set(0,.75,0),this.kitchenGroup.add(oe),this.kitchenGroup.visible=!1,e.add(this.kitchenGroup);let q=new A(new Te(1.4,1.4,1.2,10),new jt({visible:!1}));q.position.y=.6,e.add(q),this._registerHit(q,"campfire"),this._registerHit(oe,"campfire"),this.islandGroup.add(e)}_buildAnimalZone(){let e=new Le;e.position.set(-4.4,0,6.2),e.rotation.y=0,this.firstPastureGroup=e;let t=new A(new ae(4,.08,3.5),de(12121030,.9,.03,{map:Ge.grass}));t.position.y=.04,t.receiveShadow=!0,e.add(t),this.pastureMesh=t,this.pastureFenceGroup=new Le,e.add(this.pastureFenceGroup);let n=new A(new Sn(.6,.16,6,12),de(14464092,.92));n.rotation.x=Math.PI/2,n.position.set(-1.05,.18,-.85),e.add(n);let i=de(15381256,.92,.02);this.hayStarter=new A(new Te(.24,.28,.24,8),i),this.hayStarter.position.set(1.48,.2,-1.25),this.hayStarter.castShadow=!0,e.add(this.hayStarter),this.pastureUpgradeGroup=new Le;let r=de(9263922,.88,.04,{map:Ge.wood}),a=de(12745544,.85,.04,{map:Ge.wood});this.pastureShelterGroup=new Le,[[-.72,-.62],[.72,-.62],[-.72,.62],[.72,.62]].forEach(([Y,oe])=>{let q=new A(new ae(.1,1.35,.1),r);q.position.set(Y,.72,oe),q.castShadow=!0,this.pastureShelterGroup.add(q)});let o=new A(new ae(1.75,.1,1.55),a);o.position.set(0,1.42,0),o.rotation.z=-.14,o.castShadow=!0,this.pastureShelterGroup.add(o),[[-.22,.26,-.05,0],[.2,.26,-.07,.3],[-.01,.56,-.06,-.2]].forEach(([Y,oe,q,B])=>{let k=new A(new Te(.22,.22,.38,10),i);k.rotation.z=Math.PI/2,k.rotation.y=B,k.position.set(Y,oe,q),k.castShadow=!0,this.pastureShelterGroup.add(k)}),this.pastureUpgradeGroup.add(this.pastureShelterGroup),this.pastureTroughGroup=new Le;let l=new A(new ae(.85,.22,.38),r);l.position.set(0,.19,0),l.castShadow=!0;let c=new A(new ae(.74,.06,.28),new jt({color:5557494}));c.position.set(0,.28,0),this.pastureTroughGroup.add(l,c),this.pastureUpgradeGroup.add(this.pastureTroughGroup);let h=new A(new Te(.035,.04,1.15,6),r);h.position.set(-1.68,.65,-1.35);let u=new A(new ae(.75,.05,.05),r);u.position.set(-1.35,1.2,-1.1),u.rotation.y=-.4;let d=new A(new yt(.18,.18,8),de(14251782,.4,.4));d.position.set(-1.05,1.1,-.85);let p=new A(new vt(.08,8,8),de(16638023,.2,.1,{emissive:16498468,emissiveIntensity:1.6}));p.position.set(-1.05,1,-.85),this.pastureUpgradeGroup.add(h,u,d,p),this.pastureUpgradeGroup.visible=!1,e.add(this.pastureUpgradeGroup),this.pastureNurseryGroup=new Le;let f=de(14251782,.65,.2),g=new ba({color:16708551,transparent:!0,opacity:.34,roughness:.15,metalness:.05}),m=[-1.05,-.85];[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]].forEach(([Y,oe])=>{let q=new A(new ae(.07,1.38,.07),f);q.position.set(m[0]+Y,.72,m[1]+oe),q.castShadow=!0,this.pastureNurseryGroup.add(q)});let _=new A(new yt(1.08,.48,4),g);_.position.set(m[0],1.62,m[1]),_.rotation.y=Math.PI/4,this.pastureNurseryGroup.add(_);let y=new A(new Ut(.14,0),de(16096779,.2,.3,{emissive:16498468,emissiveIntensity:1.4}));y.position.set(m[0],1.88,m[1]),this.pastureNurseryGroup.add(y),this.pastureFeederGroup=new Le;let v=new A(new ae(.76,.24,.42),r);v.position.set(0,.16,0),v.castShadow=!0;let E=new A(new ae(.64,.08,.3),de(16436245,.85));E.position.set(0,.28,0);let M=new A(new Te(.16,.22,.46,8),de(14251782,.7,.15));M.position.set(-.22,.48,0),M.castShadow=!0,this.pastureFeederGroup.add(v,E,M),this.pastureNurseryGroup.add(this.pastureFeederGroup),this.pastureNurseryGroup.visible=!1,e.add(this.pastureNurseryGroup),this.eggsGroup=new Le,this.eggsGroup.position.set(-1.05,.2,-.85),e.add(this.eggsGroup),this.animalsGroup=new Le,e.add(this.animalsGroup),this._pastureTier=-1,this._applyPastureTier(0),this._registerHit(t,"animals"),this.islandGroup.add(e),this.secondPastureGroup=new Le,this.secondPastureGroup.position.set(.4,0,6.2),this.secondPastureGroup.rotation.y=0;let x=new A(new ae(4.8,.08,4.2),de(12121030,.9,.03,{map:Ge.grass}));x.position.y=.04,x.receiveShadow=!0,this.secondPastureGroup.add(x),this.secondPastureMesh=x,this.secondPastureFenceGroup=new Le,this.secondPastureGroup.add(this.secondPastureFenceGroup);let b=n.clone();b.position.set(-1.05,.18,-.85),this.secondPastureGroup.add(b),this.spHayStarter=this.hayStarter.clone(),this.secondPastureGroup.add(this.spHayStarter);let T=de(12093013,.88,.04,{map:Ge.wood});this.secondPastureUpgradeGroup=new Le,this.spShelter=this.pastureShelterGroup.clone(),this.spTrough=this.pastureTroughGroup.clone();let I=h.clone(),U=u.clone(),z=d.clone(),P=p.clone();this.secondPastureUpgradeGroup.add(this.spShelter,this.spTrough,I,U,z,P),this.secondPastureUpgradeGroup.visible=!1,this.secondPastureGroup.add(this.secondPastureUpgradeGroup),this.secondPastureNurseryGroup=new Le,[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]].forEach(([Y,oe])=>{let q=new A(new ae(.07,1.38,.07),f);q.position.set(m[0]+Y,.72,m[1]+oe),q.castShadow=!0,this.secondPastureNurseryGroup.add(q)});let N=_.clone(),H=y.clone();this.spFeederGroup=this.pastureFeederGroup.clone(),this.secondPastureNurseryGroup.add(N,H,this.spFeederGroup),this.secondPastureNurseryGroup.visible=!1,this.secondPastureGroup.add(this.secondPastureNurseryGroup),this.secondPastureEggsGroup=new Le,this.secondPastureEggsGroup.position.set(-1.05,.2,-.85),this.secondPastureGroup.add(this.secondPastureEggsGroup),this.secondPastureAnimalsGroup=new Le,this.secondPastureGroup.add(this.secondPastureAnimalsGroup),this._secondPastureTier=-1,this._applySecondPastureTier(0),this._registerHit(x,"animals"),this.secondPastureGroup.visible=!1,this.islandGroup.add(this.secondPastureGroup)}_applySecondPastureTier(e){if(this._secondPastureTier===e)return;this._secondPastureTier=e;let t=[{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][e]||{w:4.8,d:4.2},n=t.w*.5,i=t.d*.5;for(this.secondPastureMesh.scale.set(t.w/4.8,1,t.d/4.2),this.secondPastureBounds={minX:-(n-.38),maxX:n-.38,minZ:-(i-.38),maxZ:i-.38};this.secondPastureFenceGroup.children.length;)this.secondPastureFenceGroup.remove(this.secondPastureFenceGroup.children[0]);let r=de(12093013,.88,.04,{map:Ge.wood}),a=(c,h,u,d,p,f)=>{let g=new A(new ae(c,h,u),r);g.position.set(d,p,f),g.castShadow=!0,this.secondPastureFenceGroup.add(g)},o=Math.max(.8,(t.w-1.2)*.5);a(o,.11,.1,-(n-o*.5),.48,-i),a(o,.11,.1,n-o*.5,.48,-i),a(t.w,.11,.1,0,.48,i),a(.1,.11,t.d,-n,.48,0),a(.1,.11,t.d,n,.48,0);let l=e===2?8:e===1?7:5;for(let c=0;c<l;c++){let h=-n+c/(l-1)*t.w;a(.14,.72,.14,h,.36,-i),a(.14,.72,.14,h,.36,i)}if(this.spHayStarter.position.set(n-.52,.2,-(i-.5)),this.spShelter.position.set(n-.95,0,-(i-.92)),this.spTrough.position.set(n-.55,0,i-.5),this.spFeederGroup.position.set(-(n-.78),0,i-.54),this.secondPastureGroup.position.set(0+n,0,5.2),this.secondPasturePathStones&&this.secondPasturePathStones.length>=2){let c=this.secondPastureGroup.position.x,h=this.secondPastureGroup.position.z;[[c,h-(i+1.35)],[c,h-(i+.56)]].forEach(([d,p],f)=>{let g=this.secondPasturePathStones[f],m=this.getGrassHeight?this.getGrassHeight(d,p):0;g.position.set(d,m+.03,p)})}}_applyPastureTier(e){if(this._pastureTier===e)return;this._pastureTier=e;let t=[{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][e]||{w:4.8,d:4.2},n=t.w*.5,i=t.d*.5;if(this.firstPastureGroup){this.firstPastureGroup.position.set(0-n,0,5.2);let c=Ha.find(h=>h.id==="animals");c&&c.pos.set(0-n,0,5.2)}for(this.pastureMesh.scale.set(t.w/4,1,t.d/3.5),this.pastureBounds={minX:-(n-.38),maxX:n-.38,minZ:-(i-.38),maxZ:i-.38};this.pastureFenceGroup.children.length;)this.pastureFenceGroup.remove(this.pastureFenceGroup.children[0]);let r=de(12093013,.88,.04,{map:Ge.wood}),a=(c,h,u,d,p,f)=>{let g=new A(new ae(c,h,u),r);g.position.set(d,p,f),g.castShadow=!0,this.pastureFenceGroup.add(g)},o=Math.max(.8,(t.w-1.2)*.5);a(o,.11,.1,-(n-o*.5),.48,-i),a(o,.11,.1,n-o*.5,.48,-i),a(t.w,.11,.1,0,.48,i),a(.1,.11,t.d,-n,.48,0),a(.1,.11,t.d,n,.48,0);let l=e===2?8:e===1?7:5;for(let c=0;c<l;c++){let h=-n+c/(l-1)*t.w;a(.14,.72,.14,h,.36,-i),a(.14,.72,.14,h,.36,i)}if(this.hayStarter.position.set(n-.52,.2,-(i-.5)),this.pastureShelterGroup.position.set(n-.95,0,-(i-.92)),this.pastureTroughGroup.position.set(n-.55,0,i-.5),this.pastureFeederGroup&&this.pastureFeederGroup.position.set(-(n-.78),0,i-.54),this.pasturePathStones&&this.pasturePathStones.length>=2){let c=0-n,h=5.2;[[c,h-(i+1.35)],[c,h-(i+.56)]].forEach(([d,p],f)=>{let g=this.pasturePathStones[f],m=this.getGrassHeight?this.getGrassHeight(d,p):0;g.position.set(d,m+.03,p)})}}_buildMerchantZone(){let e=new Le;e.position.set(-2.8,0,-12.8),e.rotation.y=0;let t=de(14066802,.86,.05,{map:Ge.wood}),n=de(9263922,.88,.05,{map:Ge.wood}),i=new A(new ae(2.7,.22,2.8),t);i.position.set(0,.1,.2),i.receiveShadow=!0,e.add(i);for(let[d,p]of[[-1.2,-1],[1.2,-1],[-1.2,1.4],[1.2,1.4]]){let f=new A(new Te(.1,.12,.55,7),n);f.position.set(d,.28,p),f.castShadow=!0,e.add(f)}let r=new A(new ae(2.05,.78,.85),n);r.position.set(0,.52,-.35),r.castShadow=!0,e.add(r);let a=new A(new ae(2.15,.1,.96),t);a.position.set(0,.92,-.35),a.castShadow=!0,e.add(a);let o=new A(new ae(2.35,.14,1.3),de(16777215,.74,.04,{map:Ge.awning}));o.position.set(0,1.88,-.25),o.rotation.x=.2,o.castShadow=!0,e.add(o);for(let d of[-.95,.95]){let p=new A(new Te(.055,.06,1.78,6),n);p.position.set(d,1,-.7),p.castShadow=!0,e.add(p)}let l=new A(new Ut(.16,0),de(16638023,.2,.1,{emissive:16096779,emissiveIntensity:1.4}));l.position.set(-.75,1.56,.22),e.add(l);let c=new A(new ae(.54,.44,.54),t);c.position.set(-.62,1.18,-.35),c.castShadow=!0,e.add(c),[15680580,16498468,2278750].forEach((d,p)=>{let f=new A(new wt(.13,0),de(d,.55));f.position.set(.25+p*.28,1.08,-.32+p%2*.14),e.add(f)});let u=new A(new ae(.76,.36,.06),t);u.position.set(.95,1.45,-.15),u.rotation.y=.25,e.add(u),this._registerHit(r,"merchant"),this._registerHit(a,"merchant"),this._registerHit(o,"merchant"),this._registerHit(i,"merchant"),this.islandGroup.add(e)}_buildAirshipDockZone(){let e=this.airshipDockMeta||{x:-9.24,z:-15.81,ang:-2.1},t=new Le;t.position.set(e.x,0,e.z),t.rotation.y=-e.ang;let n=de(14066802,.86,.05,{map:Ge.wood}),i=de(9263922,.88,.05,{map:Ge.wood}),r=new A(new ae(5.2,.26,2.5),n);r.position.set(.8,.14,0),r.receiveShadow=!0,r.castShadow=!0,t.add(r);for(let[N,H]of[[-1.3,-1],[1.1,-1],[3.1,-1],[-1.3,1],[1.1,1],[3.1,1]]){let Y=new A(new Te(.11,.13,.95,7),i);Y.position.set(N,.42,H),Y.castShadow=!0,t.add(Y)}for(let N of[-1.1,1.1]){let H=new A(new ae(4.6,.09,.09),i);H.position.set(.9,.86,N),t.add(H)}for(let N of[-.95,.95]){let H=new A(new Te(.14,.16,.7,8),i);H.position.set(3.05,.56,N),t.add(H)}let a=new A(new Te(.06,.07,2,6),i);a.position.set(-1.1,1.12,-1),t.add(a);let o=new A(new Ut(.24,0),de(3718648,.2,.1,{emissive:959977,emissiveIntensity:1.6}));o.position.set(-1.1,2.18,-1),t.add(o);let l=new A(new ae(2.8,.16,1.35),n);l.position.set(4.55,.34,0),l.rotation.z=.08,l.castShadow=!0,t.add(l);let c=de(14870768,.8,.05);for(let N of[-.95,.95]){let H=new A(new Te(.035,.035,3.2,5),c);H.rotation.z=Math.PI/2-.14,H.position.set(4.65,.82,N*.86),t.add(H)}let h=new Le;h.position.set(7.6,5.1,0),h.rotation.y=Math.PI/2-.18,h.scale.setScalar(4.7);let u=new vt(.92,24,16);u.scale(1.65,.78,.92);let d=new A(u,de(16708551,.6,.06));d.castShadow=!0,h.add(d);let p=de(14251782,.42,.42),f=new A(new vt(.14,12,10),p);f.scale.set(.7,1,1),f.position.set(1.48,0,0),h.add(f),[-.52,.52].forEach(N=>{let H=new A(new Sn(.7,.06,10,24),p);H.rotation.y=Math.PI/2,H.scale.set(.92,.78,1),H.position.set(N,0,0),h.add(H)});let g=de(889992,.56,.12);[-1,1].forEach(N=>{let H=new A(new ae(.68,.08,.64),g);H.position.set(-.7,0,N*.88),H.rotation.x=N*.18,h.add(H);let Y=new A(new ae(.08,.09,.65),p);Y.position.set(-.38,0,N*.88),Y.rotation.x=N*.18,h.add(Y)});let m=de(7877903,.8,.06),_=de(9584654,.72,.1),y=new A(new ae(1.45,.44,.7),m);y.position.set(0,-1,0),y.castShadow=!0,h.add(y);let v=new A(new ae(1.5,.07,.76),_);v.position.set(0,-.77,0),h.add(v);let E=new A(new ae(1.36,.07,.58),_);E.position.set(0,-1.23,0),h.add(E);let M=de(16707722,.2,.2,{emissive:16498468,emissiveIntensity:.9}),x=new A(new ae(.04,.16,.44),M);x.position.set(.73,-.95,0),h.add(x),[-.42,0,.42].forEach(N=>{[-1,1].forEach(H=>{let Y=new A(new ae(.2,.14,.03),M);Y.position.set(N,-.96,H*.355),h.add(Y)})});let b=de(13358561,.45,.2);[[-.44,-.28],[.44,-.28],[-.44,.28],[.44,.28]].forEach(([N,H])=>{let Y=new A(new Te(.028,.028,.84,8),b);Y.position.set(N,-.54,H),h.add(Y)});let T=new A(new Te(.11,.14,.12,10),p);T.rotation.z=Math.PI/2,T.position.set(.76,-.92,0),h.add(T);let I=new A(new vt(.12,10,10),de(16710083,.2,.1,{emissive:16498468,emissiveIntensity:2}));I.position.set(.84,-.92,0),h.add(I);let U=new Le;U.position.set(-.82,-.96,0);let z=de(16498468,.3,.6),P=new A(new vt(.08,8,8),p);U.add(P,new A(new ae(.04,.74,.11),z),new A(new ae(.04,.11,.74),z)),h.add(U),t.add(h),this.airshipMesh=h,this.airshipBaseY=5.1,this.airshipProp=U,this.airshipProps=null,t.traverse(N=>{N.isMesh&&this._registerHit(N,"airship")}),this.islandGroup.add(t)}_buildTentInteriorScene(){this.tentCtrl=su({scene:this.scene,camera:this.camera,controls:this.controls,canvas:this.canvas,store:this.store,onOpenChest:()=>this.callbacks.onTentObjectClick&&this.callbacks.onTentObjectClick("chest"),onExit:()=>this.setMode("island")}),this.tentGroup=this.tentCtrl.tentGroup,this.tentFurnMeshes={},this.tentHitMeshes=[]}_buildLabels(){this.labelsContainer.innerHTML="",this.zoneLabels={},Ha.forEach(e=>{let t=document.createElement("button");t.type="button",t.className="world-label",t.textContent=e.label,t.addEventListener("click",n=>{n.stopPropagation(),this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(e.id)}),this.labelsContainer.appendChild(t),this.zoneLabels[e.id]=t})}setMode(e){this.mode=e;let t=e==="tent";this.islandGroup.visible=!t,this.clouds.forEach(n=>n.visible=!t),this.labelsContainer.style.display=t?"none":"block",this.tentCtrl&&this.tentCtrl.setActive(t),t||(this._applyControlsMode(!1),this._updateCameraPose())}syncFromState(){let e=this.store.camp,t=Date.now(),n=this.store.getTentLevel?this.store.getTentLevel():1;if(this.tentExteriors&&[1,2,3,4].forEach(T=>{this.tentExteriors[T]&&(this.tentExteriors[T].visible=T===n)}),this.tentCtrl&&this.tentCtrl.applyLevel(n),this.zoneLabels&&this.zoneLabels.tent){let T={1:"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1",2:"\u26FA Lv.2 \u96D9\u5C64\u5927\u5E33\u7BF7",3:"\u{1FAB5} Lv.3 \u539F\u6728\u5C0F\u5C4B",4:"\u{1F3F0} Lv.4 \u77F3\u780C\u5B85\u90B8"},I=this.store.getTentAccumulatedIncome?this.store.getTentAccumulatedIncome(t):{coins:0},U=T[n]||"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1";this.zoneLabels.tent.textContent=I.coins>0?`${U} (\u{1F4B0}+${I.coins})`:U}this.kitchenGroup&&(this.kitchenGroup.visible=this.store.hasUpgrade("kitchen")),this.greenhouseGroup&&(this.greenhouseGroup.visible=this.store.hasGreenhouse()),this.secondFarmGroup&&(this.secondFarmGroup.visible=this.store.hasSecondFarm()),this.secondGreenhouseGroup&&(this.secondGreenhouseGroup.visible=this.store.hasGreenhouse2()),Object.entries(this.tentFurnMeshes).forEach(([T,I])=>{I&&(I.visible=e.placedFurniture.includes(T))}),this.plotMeshes.forEach(T=>{if(T.index>=12&&!this.store.hasSecondFarm())return;let I=this.store.isPlotUnlocked(T.index),U=e.plots[T.index];if(T.soil.material.color.setHex(I?U.watered?4927260:7029800:4937059),nr(T.cropHolder),!I){let B=new A(new ae(.1,.34,.1),de(6583435));B.position.y=.17,T.cropHolder.add(B);return}if(!U||!U.cropId)return;let z=Nt[U.cropId],P=this.store.getPlotProgress(U,t),N=new Le,H=de(z.leafColor,.8,.03,{map:Ge.foliage}),Y=de(z.leafColor,.85,.02,{map:Ge.foliage}),oe=de(z.color,.52,.06),q=new A(new Te(.035,.05,.32,5),Y);q.position.y=.16,N.add(q);for(let B=0;B<4;B++){let k=B/4*Math.PI*2,F=new A(new yt(.14,.36,5),H);F.position.set(Math.cos(k)*.15,.15,Math.sin(k)*.15),F.rotation.z=Math.cos(k)*.55,F.rotation.x=Math.sin(k)*.55,N.add(F)}for(let B=0;B<3;B++){let k=B/3*Math.PI*2+.5,F=new A(new yt(.1,.26,5),H);F.position.set(Math.cos(k)*.09,.27,Math.sin(k)*.09),F.rotation.z=Math.cos(k)*.35,F.rotation.x=Math.sin(k)*.35,N.add(F)}if(P.pct>.45){let B=new A(new wt(.17,0),oe);B.position.y=.32,N.add(B);let k=new A(new yt(.08,.08,5),Y);k.position.y=.47,N.add(k)}if(P.state==="ready"){let B=new A(new Ut(.11),de(16498468,.2,.2,{emissive:16498468,emissiveIntensity:1.2}));B.position.y=.78,N.add(B)}N.scale.setScalar(.35+P.pct*.65),T.cropHolder.add(N)});let i=this.store.hasUpgrade("pen_9")?2:this.store.hasUpgrade("pen_6")?1:0;this._applyPastureTier(i),this.pastureUpgradeGroup&&(this.pastureUpgradeGroup.visible=i>=1),this.pastureNurseryGroup&&(this.pastureNurseryGroup.visible=this.store.hasNursery());let r=this.store.hasSecondPen(),a=this.store.hasUpgrade("pen2_9")?2:this.store.hasUpgrade("pen2_6")?1:0;this._applySecondPastureTier(a),this.secondPastureGroup&&(this.secondPastureGroup.visible=r),this.secondPasturePathGroup&&(this.secondPasturePathGroup.visible=r),this.secondPastureUpgradeGroup&&(this.secondPastureUpgradeGroup.visible=a>=1),this.secondPastureNurseryGroup&&(this.secondPastureNurseryGroup.visible=this.store.hasNursery2()),nr(this.eggsGroup),this.secondPastureEggsGroup&&nr(this.secondPastureEggsGroup);let o=[],l=[];e.incubators.forEach(T=>{r&&this.secondPastureEggsGroup&&T.pen===2?l.push(T):o.push(T)});let c=(T,I)=>{let U=T.length;T.forEach((z,P)=>{let N=Mt[z.animalId],H=this.store.getEggProgress(z,t),Y=new A(new wt(.16,0),de(H.ready?16498468:N.bodyColor,.5));Y.scale.set(.85,1.2,.85);let oe=0,q=0;if(U===1)oe=0,q=0;else if(U<=5){let B=P/U*Math.PI*2;oe=Math.cos(B)*.25,q=Math.sin(B)*.25}else if(P===0)oe=0,q=0;else if(P<=4){let B=(P-1)/Math.min(4,U-1)*Math.PI*2;oe=Math.cos(B)*.24,q=Math.sin(B)*.24}else{let B=U-5,k=(P-5)/Math.max(1,B)*Math.PI*2+.4;oe=Math.cos(k)*.44,q=Math.sin(k)*.44}Y.position.set(oe,.18,q),Y.userData.wobble=H.ready?6:1.5,I.add(Y)})};c(o,this.eggsGroup),this.secondPastureEggsGroup&&c(l,this.secondPastureEggsGroup);let h=new Map;(this.animalActors||[]).forEach(T=>{T&&T.uid&&h.set(T.uid,T)}),nr(this.animalsGroup),this.secondPastureAnimalsGroup&&nr(this.secondPastureAnimalsGroup),this.animalActors=[];let u=this.pastureBounds,d=this.secondPastureBounds||u,p=T=>[[T.maxX*.45,T.minZ*.45],[T.minX*.25,T.maxZ*.45],[T.maxX*.65,T.maxZ*.4],[T.minX*.6,T.maxZ*.35],[.2,-.15],[T.maxX*.72,-.1],[T.minX*.65,T.maxZ*.68],[.1,T.maxZ*.72],[T.maxX*.68,T.maxZ*.66]],f=p(u),g=p(d),m=0,_=0;e.animals.forEach((T,I)=>{let U=Mt[T.animalId],z=this.store.getAnimalProgress(T,t),P=this.store.getByproductProgress(T,t),N=zp(T.animalId,z.ready),H=r&&this.secondPastureAnimalsGroup&&T.pen===2,Y=H?2:1,oe=H?this.secondPastureAnimalsGroup:this.animalsGroup,q=H?d:u,B=H?g:f,k=H?_++:m++,[F,Z]=B[k%B.length],ve=T.uid||`idx_${I}`,w=h.get(ve),R=Math.max(.32,Math.min(.62,(U?.scale||.85)*(z.ready?.52:.36))),X=F,ne=Z,O,se;if(w&&w.group===Y)X=At.clamp(w.mesh.position.x,q.minX,q.maxX),ne=At.clamp(w.mesh.position.z,q.minZ,q.maxZ),N.position.set(X,w.mesh.position.y||.08,ne),N.rotation.y=w.mesh.rotation.y||0,O=w.target?w.target.clone():new C(X,.08,ne),se=typeof w.wait=="number"?w.wait:1.5;else{N.position.set(X,.08,ne);let j=X,K=ne,he=q.maxX-q.minX,Q=q.maxZ-q.minZ;for(let S=0;S<12;S++){let le=q.minX+Math.random()*he,J=q.minZ+Math.random()*Q;if(!(Math.hypot(le- -1.05,J- -.85)<.85+R)&&Math.hypot(le-X,J-ne)>=.7){j=le,K=J;break}}N.rotation.y=Math.atan2(j-X,K-ne),O=new C(j,.08,K),se=2+Math.random()*2.5}let W=null;if(P?.ready?W=P.byproduct.icon:z.ready?W="\u2728":T.fedFav?W="\u{1F496}":T.fedCount===0&&(W="\u{1F955}"),W){let j=Fp(W);j.position.set(0,1.15,0),N.add(j),N.userData.statusSprite=j}oe.add(N),this.animalActors.push({uid:ve,mesh:N,animalId:T.animalId,radius:R,bounds:q,group:Y,nestCenter:[-1.05,-.85],target:O,wait:se})});let y=e.plots.filter(T=>this.store.isPlotUnlocked(T.index)&&T.cropId&&this.store.getPlotProgress(T,t).state==="ready").length,v=e.incubators.filter(T=>this.store.getEggProgress(T,t).ready).length,E=e.animals.filter(T=>this.store.getAnimalProgress(T,t).ready).length,M=e.animals.filter(T=>this.store.getByproductProgress(T,t)?.ready).length,x=this.store.hasSecondFarm()?this.store.hasGreenhouse()&&this.store.hasGreenhouse2()?"\u{1F33F} \u96D9\u5340\u6EAB\u5BA4\u8FB2\u7530":"\u{1F33E} \u96D9\u5340\u8FB2\u7530":this.store.hasGreenhouse()?"\u{1F33F} \u6EAB\u5BA4\u8FB2\u7530":"\u{1F331} \u6236\u5916\u8FB2\u5730";this.zoneLabels.farm&&(this.zoneLabels.farm.textContent=y>0?`${x} (\u2728${y}\u53EF\u6536)`:x);let b=this.store.hasSecondPen()?this.store.hasNursery()&&this.store.hasNursery2()?"\u{1F31F} \u96D9\u5340\u6046\u6EAB\u7267\u5834":"\u{1F3E1} \u96D9\u5340\u7267\u5834":this.store.hasNursery()?"\u{1F31F} \u6046\u6EAB\u7267\u5834":"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834";if(this.zoneLabels.animals){let T=v+E+M;this.zoneLabels.animals.textContent=T>0?`${b} (\u2728${T}\u5C31\u7DD2)`:b}}_bindEvents(){window.addEventListener("resize",()=>this._updateCameraPose());let e=0,t=0;this.canvas.addEventListener("pointerdown",n=>{e=n.clientX,t=n.clientY}),this.canvas.addEventListener("pointerup",n=>{if(Math.hypot(n.clientX-e,n.clientY-t)>8)return;let i=this.canvas.getBoundingClientRect();if(this.pointer.x=(n.clientX-i.left)/i.width*2-1,this.pointer.y=-((n.clientY-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),this.mode==="tent"){let a=this.raycaster.intersectObjects(this.tentHitMeshes,!0);a.length>0&&a[0].object.userData.tentObj&&this.callbacks.onTentObjectClick&&this.callbacks.onTentObjectClick(a[0].object.userData.tentObj);return}let r=this.raycaster.intersectObjects(this.zoneHitMeshes,!1);r.length>0&&r[0].object.userData.zoneId&&this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(r[0].object.userData.zoneId)})}_updateAnimations(e){if(this.flameParts.forEach((n,i)=>{let r=.86+Math.sin(this.elapsed*(8.5+i*2.4)+i*1.3)*.18,a=.94+Math.cos(this.elapsed*(6+i*1.9)+i)*.08;n.scale.set(a,r,a),n.rotation.x=Math.sin(this.elapsed*(4.5+i)+i)*.09}),this.flameSparks&&this.flameSparks.forEach(n=>{let i=(this.elapsed*.9+n.userData.phase)%1.4;n.position.y=.45+i*.95,n.position.x=n.userData.baseX+Math.sin(this.elapsed*5+n.userData.phase)*.08,n.position.z=n.userData.baseZ+Math.cos(this.elapsed*4.5+n.userData.phase)*.08;let r=Math.max(.05,1-i/1.4);n.scale.setScalar(r)}),Ge.water&&(Ge.water.offset.y+=e*.85),this.swayingFlora&&this.swayingFlora.forEach(n=>{n.group.rotation.z=Math.sin(this.elapsed*2.1+n.phase)*n.amp,n.group.rotation.x=Math.cos(this.elapsed*1.6+n.phase*.7)*(n.amp*.65)}),this.distantIslands&&this.distantIslands.forEach(n=>{n.position.y=n.userData.baseY+Math.sin(this.elapsed*.75+n.userData.phase)*.35}),this.distantSpinners&&this.distantSpinners.forEach(n=>{n.mesh.rotation.y+=e*n.speed}),this.festivalPoints&&this.festivalPoints.geometry){let n=this.festivalPoints.geometry.getAttribute("position"),{mode:i,speeds:r,count:a}=this.festivalPoints.userData;for(let o=0;o<a;o++){let l=n.getX(o),c=n.getY(o),h=r[o]||1;i==="rise"?(c+=e*h,c>14&&(c=-1)):(c-=e*h,c<-2&&(c=16)),l+=Math.sin(this.elapsed*.9+o*.7)*e*.25,n.setXY(o,l,c)}n.needsUpdate=!0}if(this.festivalSkyLanterns&&this.festivalSkyLanterns.length&&this.festivalSkyLanterns.forEach(n=>{n.position.y+=e*n.userData.speed,n.position.x=n.userData.baseX+Math.sin(this.elapsed*.7+n.userData.phase)*.45,n.position.y>16&&(n.position.y=.5)}),this.airshipMesh){let n=this.airshipBaseY||2.6;this.airshipMesh.position.y=n+Math.sin(this.elapsed*1.35)*.14,this.airshipMesh.rotation.z=Math.sin(this.elapsed*.85)*.025,this.airshipMesh.rotation.x=Math.cos(this.elapsed*1.05)*.018}this.airshipProps&&this.airshipProps.length?this.airshipProps.forEach(n=>{n.rotation.x+=e*12}):this.airshipProp&&(this.airshipProp.rotation.x+=e*11),this.fireLight.intensity=2.3+Math.sin(this.elapsed*11)*.45,this.crystals.forEach((n,i)=>{n.rotation.y+=e*(.4+i%2*.2)}),this.clouds.forEach(n=>{n.userData.angle+=n.userData.speed*e,n.position.x=Math.cos(n.userData.angle)*n.userData.dist,n.position.z=Math.sin(n.userData.angle)*n.userData.dist}),this.eggsGroup.children.forEach((n,i)=>{n.rotation.z=Math.sin(this.elapsed*(n.userData.wobble||1.5)+i)*.16}),this.secondPastureEggsGroup&&this.secondPastureEggsGroup.children.forEach((n,i)=>{n.rotation.z=Math.sin(this.elapsed*(n.userData.wobble||1.5)+i)*.16});let t=this.pastureBounds||{minX:-1.62,maxX:1.62,minZ:-1.36,maxZ:1.36};this.animalActors.forEach((n,i)=>{let r=n.bounds||t,a=r.maxX-r.minX,o=r.maxZ-r.minZ;if(n.wait-=e,n.wait<=0){let f=n.mesh.position.x,g=n.mesh.position.z;for(let m=0;m<14;m++){let _=r.minX+Math.random()*a,y=r.minZ+Math.random()*o;if(n.nestCenter&&Math.hypot(_-n.nestCenter[0],y-n.nestCenter[1])<.85+n.radius)continue;let v=!0;for(let E=0;E<this.animalActors.length;E++){if(E===i)continue;let M=this.animalActors[E];if(M.group!==n.group)continue;let x=n.radius+M.radius+.22;if(Math.hypot(_-M.mesh.position.x,y-M.mesh.position.z)<x||Math.hypot(_-M.target.x,y-M.target.z)<x){v=!1;break}}if(v){f=_,g=y;break}}n.target.set(f,.08,g),n.wait=2.4+Math.random()*3.2}let l=n.target.x-n.mesh.position.x,c=n.target.z-n.mesh.position.z,h=Math.hypot(l,c),{headGroup:u,tail:d,statusSprite:p}=n.mesh.userData;if(h>.12){let f=Math.min(h,e*.78);n.mesh.position.x+=l/h*f,n.mesh.position.z+=c/h*f;let m=Math.atan2(l,c)-n.mesh.rotation.y;for(;m>Math.PI;)m-=Math.PI*2;for(;m<-Math.PI;)m+=Math.PI*2;n.mesh.rotation.y+=m*Math.min(1,e*8),n.mesh.position.y=.08+Math.abs(Math.sin(this.elapsed*7+i))*.06,u&&(u.rotation.x=Math.sin(this.elapsed*7+i)*.08,u.rotation.y=0)}else{n.mesh.position.y=.08;let f=this.elapsed*2.4+i*1.7;if(u)if(n.animalId==="chicken"||n.animalId==="duck"){let g=Math.max(0,Math.sin(f*2.2));u.rotation.x=g>.55?(g-.55)*1.35:0,u.rotation.y=Math.sin(f*.7)*.18}else n.animalId==="pig"?(u.rotation.x=.25+Math.max(0,Math.sin(f*1.8))*.3,u.rotation.y=Math.sin(f*3.1)*.16):(u.rotation.x=Math.max(0,Math.sin(f*.9))*.42,u.rotation.y=Math.sin(f*.5)*.12)}d&&(n.animalId==="cow"||n.animalId==="sheep"||n.animalId==="pig")&&(d.rotation.z=Math.sin(this.elapsed*5.2+i*2.1)*.32),p&&(p.position.y=1.15+Math.sin(this.elapsed*3.4+i)*.06)});for(let n=0;n<this.animalActors.length;n++)for(let i=n+1;i<this.animalActors.length;i++){let r=this.animalActors[n],a=this.animalActors[i];if(r.group!==a.group)continue;let o=a.mesh.position.x-r.mesh.position.x,l=a.mesh.position.z-r.mesh.position.z,c=Math.hypot(o,l),h=r.radius+a.radius+.16;if(c<h){c<.001&&(o=1,l=0,c=1);let u=(h-c)*.5,d=o/c,p=l/c;r.mesh.position.x-=d*u,r.mesh.position.z-=p*u,a.mesh.position.x+=d*u,a.mesh.position.z+=p*u,(Math.hypot(r.target.x-a.mesh.position.x,r.target.z-a.mesh.position.z)<h||Math.hypot(r.target.x-r.mesh.position.x,r.target.z-r.mesh.position.z)<.35)&&(r.target.set(r.mesh.position.x,.08,r.mesh.position.z),r.wait=Math.max(r.wait,1.2+Math.random()*1.5)),(Math.hypot(a.target.x-r.mesh.position.x,a.target.z-r.mesh.position.z)<h||Math.hypot(a.target.x-a.mesh.position.x,a.target.z-a.mesh.position.z)<.35)&&(a.target.set(a.mesh.position.x,.08,a.mesh.position.z),a.wait=Math.max(a.wait,1.2+Math.random()*1.5))}}this.animalActors.forEach(n=>{let i=n.bounds||t;if(n.mesh.position.x=At.clamp(n.mesh.position.x,i.minX,i.maxX),n.mesh.position.z=At.clamp(n.mesh.position.z,i.minZ,i.maxZ),n.nestCenter){let r=n.mesh.position.x-n.nestCenter[0],a=n.mesh.position.z-n.nestCenter[1],o=Math.hypot(r,a),l=.8+n.radius;o<l&&o>.001&&(n.mesh.position.x=n.nestCenter[0]+r/o*l,n.mesh.position.z=n.nestCenter[1]+a/o*l)}n.target.x=At.clamp(n.target.x,i.minX,i.maxX),n.target.z=At.clamp(n.target.z,i.minZ,i.maxZ)})}_updateLabelPositions(){if(this.mode!=="island")return;let e=window.innerWidth,t=window.innerHeight;Ha.forEach(n=>{let i=this.zoneLabels[n.id];if(!i)return;let r=new C(n.pos.x,n.labelY??2.2,n.pos.z).project(this.camera);if(r.z>1)i.style.opacity="0",i.style.pointerEvents="none";else{let a=(r.x*.5+.5)*e,o=(-r.y*.5+.5)*t;i.style.opacity="1",i.style.pointerEvents="auto",i.style.transform=`translate(-50%, -50%) translate(${a}px, ${o}px)`}})}_animate(){requestAnimationFrame(()=>this._animate());let e=Math.min(.05,this.clock.getDelta());if(!(this._contextLost||document.visibilityState==="hidden")){if(this.elapsed+=e,this._updateAnimations(e),this.tentCtrl&&this.tentCtrl.update(e,this.elapsed),this.controls){if(this.mode!=="tent"){let t=this.controls.target.x,n=this.controls.target.z,i=At.clamp(t,-11,11),r=At.clamp(n,-11,11);(i!==t||r!==n)&&(this.camera.position.x+=i-t,this.camera.position.z+=r-n,this.controls.target.x=i,this.controls.target.z=r),this.controls.target.y!==0&&(this.camera.position.y-=this.controls.target.y,this.controls.target.y=0)}this.controls.update()}this.renderer.render(this.scene,this.camera),this._updateLabelPositions()}}};var Ba={egg_chicken:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="27" rx="14" ry="13" fill="#fde047" stroke="#b45309" stroke-width="2"/>
    <path d="M21 14 Q24 9 27 14" fill="#f97316" stroke="#b45309" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="19" cy="24" r="2.2" fill="#1e293b"/>
    <circle cx="29" cy="24" r="2.2" fill="#1e293b"/>
    <polygon points="21,27 27,27 24,31" fill="#f97316" stroke="#b45309" stroke-width="1.2" stroke-linejoin="round"/>
    <ellipse cx="15" cy="28" rx="2.5" ry="1.5" fill="#fb7185" opacity="0.7"/>
    <ellipse cx="33" cy="28" rx="2.5" ry="1.5" fill="#fb7185" opacity="0.7"/>
  </svg>`,egg_duck:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="27" rx="14" ry="13" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
    <path d="M16 16 Q24 11 32 16" stroke="#eab308" stroke-width="2" stroke-linecap="round"/>
    <circle cx="19" cy="23" r="2.2" fill="#1e293b"/>
    <circle cx="29" cy="23" r="2.2" fill="#1e293b"/>
    <ellipse cx="24" cy="29" rx="6.5" ry="3.2" fill="#fb923c" stroke="#c2410c" stroke-width="1.4"/>
  </svg>`,egg_pig:`<svg viewBox="0 0 48 48" fill="none">
    <path d="M10 17 L14 8 L20 14 Z" fill="#f472b6" stroke="#be185d" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M38 17 L34 8 L28 14 Z" fill="#f472b6" stroke="#be185d" stroke-width="1.8" stroke-linejoin="round"/>
    <ellipse cx="24" cy="27" rx="15" ry="13.5" fill="#fbcfe8" stroke="#be185d" stroke-width="2"/>
    <circle cx="18" cy="23" r="2.1" fill="#1e293b"/>
    <circle cx="30" cy="23" r="2.1" fill="#1e293b"/>
    <ellipse cx="24" cy="30" rx="7" ry="4.6" fill="#f472b6" stroke="#be185d" stroke-width="1.6"/>
    <circle cx="21.5" cy="30" r="1.4" fill="#831843"/>
    <circle cx="26.5" cy="30" r="1.4" fill="#831843"/>
  </svg>`,egg_sheep:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="10.5" cy="24" rx="5.5" ry="3.2" transform="rotate(-28 10.5 24)" fill="#64748b" stroke="#334155" stroke-width="1.8"/>
    <ellipse cx="37.5" cy="24" rx="5.5" ry="3.2" transform="rotate(28 37.5 24)" fill="#64748b" stroke="#334155" stroke-width="1.8"/>
    <ellipse cx="24" cy="28" rx="12.5" ry="11.5" fill="#f5e6d3" stroke="#78350f" stroke-width="2"/>
    <path d="M12 19 Q11 12 17 12 Q20 8 24 10 Q28 8 31 12 Q37 12 36 19 Q33 22 29 19 Q24 22 19 19 Q15 22 12 19 Z" fill="#ffffff" stroke="#64748b" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="19" cy="26.5" r="2" fill="#1e293b"/>
    <circle cx="29" cy="26.5" r="2" fill="#1e293b"/>
    <ellipse cx="15.5" cy="30" rx="2.2" ry="1.3" fill="#fb7185" opacity="0.6"/>
    <ellipse cx="32.5" cy="30" rx="2.2" ry="1.3" fill="#fb7185" opacity="0.6"/>
    <path d="M24 29 V32.5 M21.5 34 Q24 35.8 26.5 34" stroke="#78350f" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,egg_cow:`<svg viewBox="0 0 48 48" fill="none">
    <path d="M12 15 Q9 8 15 11" fill="#fde68a" stroke="#78350f" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M36 15 Q39 8 33 11" fill="#fde68a" stroke="#78350f" stroke-width="1.8" stroke-linecap="round"/>
    <ellipse cx="10" cy="21" rx="4.5" ry="2.8" transform="rotate(-20 10 21)" fill="#334155"/>
    <ellipse cx="38" cy="21" rx="4.5" ry="2.8" transform="rotate(20 38 21)" fill="#334155"/>
    <ellipse cx="24" cy="26" rx="14" ry="13" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <path d="M14 17 Q20 19 18 24 Q13 25 11 20 Z" fill="#334155"/>
    <circle cx="19" cy="24" r="2" fill="#0f172a"/>
    <circle cx="29" cy="24" r="2" fill="#0f172a"/>
    <ellipse cx="24" cy="33" rx="9" ry="5.5" fill="#fbcfe8" stroke="#be185d" stroke-width="1.5"/>
    <circle cx="20.5" cy="32.5" r="1.4" fill="#9d174d"/>
    <circle cx="27.5" cy="32.5" r="1.4" fill="#9d174d"/>
  </svg>`,crop_sweet_potato:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="27" rx="14" ry="9" transform="rotate(-22 24 27)" fill="#9d174d" stroke="#500724" stroke-width="2"/>
    <ellipse cx="22" cy="25" rx="7" ry="3" transform="rotate(-22 22 25)" fill="#ec4899" opacity="0.35"/>
    <path d="M30 17 Q33 10 38 11 Q36 16 31 19" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>
  </svg>`,crop_corn:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="23" rx="8" ry="14" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
    <path d="M18 17 H30 M17 22 H31 M18 27 H30" stroke="#eab308" stroke-width="1.6"/>
    <path d="M15 24 Q14 38 24 41 Q20 33 19 25 Z" fill="#22c55e" stroke="#15803d" stroke-width="1.6"/>
    <path d="M33 24 Q34 38 24 41 Q28 33 29 25 Z" fill="#16a34a" stroke="#15803d" stroke-width="1.6"/>
  </svg>`,crop_tomato:`<svg viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="27" r="13.5" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
    <ellipse cx="19" cy="22" rx="4" ry="2.2" transform="rotate(-30 19 22)" fill="#fca5a5" opacity="0.65"/>
    <path d="M24 14 L20 9 L24 11 L28 9 Z" fill="#22c55e" stroke="#15803d" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M17 15 L24 13 L31 15" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`,crop_strawberry:`<svg viewBox="0 0 48 48" fill="none">
    <path d="M12 20 Q12 13 24 14 Q36 13 36 20 Q35 34 24 40 Q13 34 12 20 Z" fill="#f43f5e" stroke="#9f1239" stroke-width="2"/>
    <path d="M17 14 L24 9 L31 14 L24 16 Z" fill="#22c55e" stroke="#15803d" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="19" cy="23" r="1.2" fill="#fde047"/>
    <circle cx="25" cy="21" r="1.2" fill="#fde047"/>
    <circle cx="29" cy="25" r="1.2" fill="#fde047"/>
    <circle cx="22" cy="29" r="1.2" fill="#fde047"/>
    <circle cx="26" cy="32" r="1.2" fill="#fde047"/>
  </svg>`,crop_pumpkin:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="17" cy="28" rx="8.5" ry="11.5" fill="#ea580c" stroke="#9a3412" stroke-width="1.8"/>
    <ellipse cx="31" cy="28" rx="8.5" ry="11.5" fill="#ea580c" stroke="#9a3412" stroke-width="1.8"/>
    <ellipse cx="24" cy="28" rx="8" ry="12" fill="#f97316" stroke="#9a3412" stroke-width="1.8"/>
    <path d="M23 16 Q24 9 29 10" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>
  </svg>`,meat_chicken:`<svg viewBox="0 0 48 48" fill="none">
    <path d="M14 28 Q12 16 24 15 Q34 14 34 24 Q34 32 23 32 Z" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>
    <path d="M14 29 L9 34" stroke="#fef3c7" stroke-width="5" stroke-linecap="round"/>
    <circle cx="8" cy="35" r="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  </svg>`,meat_duck:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="26" cy="24" rx="12" ry="9.5" transform="rotate(-18 26 24)" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
    <ellipse cx="28" cy="22" rx="6" ry="3.5" transform="rotate(-18 28 22)" fill="#fca5a5" opacity="0.5"/>
    <path d="M14 30 L9 35" stroke="#fef3c7" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`,meat_pig:`<svg viewBox="0 0 48 48" fill="none">
    <path d="M10 18 Q24 10 38 18 L34 32 Q24 37 14 32 Z" fill="#fb7185" stroke="#9f1239" stroke-width="2" stroke-linejoin="round"/>
    <path d="M14 22 Q24 17 34 22" stroke="#ffe4e6" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M16 28 Q24 24 32 28" stroke="#ffe4e6" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,meat_sheep:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="26" cy="26" rx="12" ry="10" fill="#e11d48" stroke="#881337" stroke-width="2"/>
    <ellipse cx="26" cy="26" rx="7" ry="5" fill="#fda4af" opacity="0.45"/>
    <path d="M15 21 L9 14" stroke="#fef3c7" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`,meat_cow:`<svg viewBox="0 0 48 48" fill="none">
    <path d="M10 22 Q13 13 27 14 Q38 15 37 26 Q36 35 22 35 Q10 34 10 22 Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="2"/>
    <path d="M16 22 Q22 18 28 24 M19 29 Q26 26 31 30" stroke="#fecdd3" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/>
  </svg>`,prod_egg_chicken:`<svg viewBox="0 0 48 48" fill="none">
    <path d="M24 9 C32 9 36 22 36 30 C36 37 31 40 24 40 C17 40 12 37 12 30 C12 22 16 9 24 9 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <ellipse cx="20" cy="21" rx="2.5" ry="5" transform="rotate(-15 20 21)" fill="#ffffff" opacity="0.7"/>
  </svg>`,prod_egg_duck:`<svg viewBox="0 0 48 48" fill="none">
    <path d="M24 9 C32 9 36 22 36 30 C36 37 31 40 24 40 C17 40 12 37 12 30 C12 22 16 9 24 9 Z" fill="#a7f3d0" stroke="#0d9488" stroke-width="2"/>
    <ellipse cx="20" cy="21" rx="2.5" ry="5" transform="rotate(-15 20 21)" fill="#ffffff" opacity="0.65"/>
  </svg>`,prod_wool:`<svg viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="13.5" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>
    <path d="M14 18 Q24 24 34 18 M12 25 Q24 30 36 25 M16 32 Q24 26 32 32" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
  </svg>`,prod_milk:`<svg viewBox="0 0 48 48" fill="none">
    <path d="M18 10 H30 L33 18 V38 H15 V18 Z" fill="#f8fafc" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/>
    <rect x="17" y="8" width="14" height="4" rx="1.5" fill="#0284c7"/>
    <rect x="17" y="23" width="14" height="9" fill="#bae6fd"/>
  </svg>`,dish_roasted_sweet_potato:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="30" rx="16" ry="9" transform="rotate(-14 24 30)" fill="#7c2d12" stroke="#431407" stroke-width="2"/>
    <ellipse cx="24" cy="28" rx="11" ry="5" transform="rotate(-14 24 28)" fill="#facc15" stroke="#ca8a04" stroke-width="1.4"/>
    <rect x="21" y="24" width="6" height="4.5" rx="1" transform="rotate(-14 24 26)" fill="#fef08a" stroke="#eab308" stroke-width="1"/>
    <path d="M17 16 Q15 11 18 8 M24 14 Q22 9 25 6 M31 16 Q29 11 32 8" stroke="#cbd5e1" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/>
  </svg>`,dish_butter_corn:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="27" rx="15" ry="8.5" transform="rotate(-18 24 27)" fill="#facc15" stroke="#a16207" stroke-width="2"/>
    <path d="M15 24 L20 33 M21 21 L26 31 M27 19 L32 29" stroke="#92400e" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
    <rect x="20" y="20" width="8" height="6" rx="1.5" transform="rotate(-18 24 23)" fill="#fef9c3" stroke="#eab308" stroke-width="1.4"/>
    <path d="M9 32 L13 30 M36 22 L40 20" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,dish_grilled_chicken:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="36" rx="17" ry="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8"/>
    <path d="M14 27 Q14 14 27 14 Q36 14 36 24 Q35 31 23 31 Z" fill="#c2410c" stroke="#7c2d12" stroke-width="2"/>
    <path d="M21 17 L27 28 M27 16 L32 26" stroke="#431407" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>
    <path d="M14 28 L9 33" stroke="#fef3c7" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="8" cy="34" r="2.6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
    <circle cx="32" cy="31" r="2.2" fill="#22c55e"/>
  </svg>`,dish_omelet:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="34" rx="17" ry="6.5" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8"/>
    <path d="M10 27 Q11 17 24 17 Q37 17 38 27 Q35 34 24 34 Q13 34 10 27 Z" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
    <path d="M15 24 Q19 20 23 25 Q27 29 32 23" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" fill="none"/>
    <circle cx="24" cy="21" r="2" fill="#22c55e"/>
  </svg>`,dish_tomato_soup:`<svg viewBox="0 0 48 48" fill="none">
    <path d="M8 23 H40 C39 35 32 39 24 39 C16 39 9 35 8 23 Z" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
    <ellipse cx="24" cy="23" rx="15" ry="5.5" fill="#dc2626" stroke="#991b1b" stroke-width="1.6"/>
    <path d="M17 23 Q24 20 30 23 Q25 26 20 24" stroke="#fef3c7" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <ellipse cx="24" cy="22.5" rx="2.8" ry="1.5" fill="#22c55e"/>
  </svg>`,dish_salted_duck_egg:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="17" cy="27" rx="10" ry="12" transform="rotate(-12 17 27)" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
    <ellipse cx="17" cy="28" rx="5.5" ry="6.5" transform="rotate(-12 17 28)" fill="#f97316" stroke="#c2410c" stroke-width="1.4"/>
    <ellipse cx="32" cy="27" rx="10" ry="12" transform="rotate(12 32 27)" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
    <ellipse cx="32" cy="28" rx="5.5" ry="6.5" transform="rotate(12 32 28)" fill="#fb923c" stroke="#c2410c" stroke-width="1.4"/>
  </svg>`,dish_strawberry_jam:`<svg viewBox="0 0 48 48" fill="none">
    <rect x="13" y="16" width="22" height="23" rx="5" fill="#e11d48" stroke="#881337" stroke-width="2"/>
    <path d="M12 15 Q24 11 36 15 L34 19 H14 Z" fill="#fda4af" stroke="#9f1239" stroke-width="1.8" stroke-linejoin="round"/>
    <rect x="16" y="23" width="16" height="10" rx="2" fill="#fff1f2"/>
    <path d="M24 25 C21 25 21 30 24 31 C27 30 27 25 24 25 Z" fill="#f43f5e"/>
  </svg>`,dish_strawberry_milk:`<svg viewBox="0 0 48 48" fill="none">
    <path d="M28 7 L25 18" stroke="#f43f5e" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M15 16 H33 L31 39 H17 Z" fill="#fbcfe8" stroke="#be185d" stroke-width="2" stroke-linejoin="round"/>
    <path d="M16 20 H32" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    <circle cx="33" cy="16" r="4" fill="#f43f5e" stroke="#9f1239" stroke-width="1.5"/>
  </svg>`,dish_pumpkin_soup:`<svg viewBox="0 0 48 48" fill="none">
    <path d="M8 23 H40 C39 35 32 39 24 39 C16 39 9 35 8 23 Z" fill="#fef3c7" stroke="#78350f" stroke-width="2"/>
    <ellipse cx="24" cy="23" rx="15" ry="5.5" fill="#f97316" stroke="#c2410c" stroke-width="1.6"/>
    <path d="M18 23 Q24 20 30 23" stroke="#fef9c3" stroke-width="2" stroke-linecap="round" fill="none"/>
    <circle cx="21" cy="24" r="1.2" fill="#fde047"/>
    <circle cx="27" cy="22" r="1.2" fill="#fde047"/>
  </svg>`,dish_creamy_pumpkin_soup:`<svg viewBox="0 0 48 48" fill="none">
    <path d="M8 23 H40 C39 35 32 39 24 39 C16 39 9 35 8 23 Z" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
    <ellipse cx="24" cy="23" rx="15" ry="5.5" fill="#fb923c" stroke="#ea580c" stroke-width="1.6"/>
    <path d="M16 23 C19 20 29 20 31 23 C28 26 20 26 18 23" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    <rect x="22" y="20" width="4" height="3.5" rx="0.8" fill="#fde68a" stroke="#b45309" stroke-width="1"/>
  </svg>`,dish_roast_duck:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="35" rx="17" ry="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8"/>
    <ellipse cx="25" cy="25" rx="13" ry="8.5" fill="#9a3412" stroke="#431407" stroke-width="2"/>
    <ellipse cx="27" cy="22" rx="6" ry="2.8" fill="#fb923c" opacity="0.5"/>
    <path d="M12 24 L8 18" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="34" cy="31" r="2.5" fill="#22c55e"/>
  </svg>`,dish_smoked_bacon:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="35" rx="17" ry="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8"/>
    <path d="M11 21 Q19 16 26 20 Q33 23 37 19 L36 25 Q31 29 24 25 Q18 22 10 26 Z" fill="#be123c" stroke="#881337" stroke-width="1.6"/>
    <path d="M11 28 Q19 23 26 27 Q33 30 37 26 L36 31 Q31 35 24 31 Q18 28 10 32 Z" fill="#e11d48" stroke="#881337" stroke-width="1.6"/>
    <path d="M13 23 Q24 20 34 23 M13 29 Q24 26 34 29" stroke="#ffe4e6" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,dish_roast_lamb:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="35" rx="17" ry="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8"/>
    <path d="M17 14 L21 23 M25 13 L26 22 M32 15 L30 23" stroke="#fef3c7" stroke-width="3" stroke-linecap="round"/>
    <rect x="13" y="21" width="22" height="11" rx="5" fill="#9f1239" stroke="#4c0519" stroke-width="2"/>
    <path d="M16 32 Q24 29 33 31" stroke="#22c55e" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,dish_charcoal_steak:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="35" rx="17" ry="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8"/>
    <path d="M11 24 Q13 15 26 16 Q37 17 36 26 Q35 33 22 33 Q11 32 11 24 Z" fill="#7f1d1d" stroke="#450a0a" stroke-width="2"/>
    <path d="M16 20 L24 29 M23 18 L31 28 M29 19 L17 29" stroke="#27120b" stroke-width="1.8" stroke-linecap="round" opacity="0.75"/>
    <rect x="21" y="21" width="6" height="4.5" rx="1" fill="#fef08a" stroke="#ca8a04" stroke-width="1.2"/>
  </svg>`,dish_chicken_corn_soup:`<svg viewBox="0 0 48 48" fill="none">
    <path d="M8 23 H40 C39 35 32 39 24 39 C16 39 9 35 8 23 Z" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
    <ellipse cx="24" cy="23" rx="15" ry="5.5" fill="#fef08a" stroke="#eab308" stroke-width="1.6"/>
    <circle cx="19" cy="23" r="2" fill="#facc15"/>
    <circle cx="29" cy="23.5" r="2" fill="#facc15"/>
    <rect x="22" y="21" width="4" height="3.5" rx="1" fill="#fb923c"/>
    <circle cx="25" cy="24.5" r="1.4" fill="#22c55e"/>
  </svg>`,dish_pumpkin_pork:`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="35" rx="17" ry="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8"/>
    <ellipse cx="17" cy="27" rx="7" ry="5" fill="#f97316" stroke="#c2410c" stroke-width="1.6"/>
    <ellipse cx="29" cy="26" rx="8.5" ry="6.5" fill="#be123c" stroke="#881337" stroke-width="1.8"/>
    <path d="M25 23 L32 29" stroke="#4c0519" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`,dish_beef_tomato_stew:`<svg viewBox="0 0 48 48" fill="none">
    <path d="M9 22 H39 C38 34 32 39 24 39 C16 39 10 34 9 22 Z" fill="#334155" stroke="#0f172a" stroke-width="2"/>
    <ellipse cx="24" cy="22" rx="14.5" ry="5.5" fill="#991b1b" stroke="#450a0a" stroke-width="1.6"/>
    <rect x="16" y="20" width="5" height="4" rx="1" fill="#78350f"/>
    <rect x="25" y="21" width="5" height="4" rx="1" fill="#78350f"/>
    <circle cx="22" cy="22" r="2.2" fill="#ef4444"/>
    <circle cx="29" cy="20.5" r="1.6" fill="#22c55e"/>
  </svg>`};function Vp(s){return`<svg viewBox="0 0 48 48" fill="none">
    <rect x="7" y="7" width="34" height="34" rx="8" fill="#1e293b" stroke="#22c55e" stroke-width="1.8" stroke-dasharray="3 2"/>
    <g transform="translate(5 5) scale(0.79)">${s.replace(/<svg[^>]*>|<\/svg>/g,"")}</g>
    <circle cx="38" cy="11" r="6" fill="#22c55e"/>
    <path d="M35 11 H41 M38 8 V14" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
  </svg>`}function _t(s,e="\u{1F4E6}",t=""){let n=t?`rpg-svg-icon sz-${t}`:"rpg-svg-icon";if(Ba[s])return`<span class="${n}">${Ba[s]}</span>`;if(s.startsWith("seed_")){let i="crop_"+s.slice(5);if(Ba[i])return`<span class="${n}">${Vp(Ba[i])}</span>`}return`<span class="rpg-emoji-fallback">${e}</span>`}var Ue=s=>document.getElementById(s),pe=new cr,Jn=null,hn=null,Tn="buy",Rn=null,Ct=1,bs="campfire",rr=null;function ar(s){let e=Ue("toast");e&&(e.textContent=s,e.classList.add("show"),clearTimeout(ar._t),ar._t=setTimeout(()=>e.classList.remove("show"),2600))}pe.onToast(ar);function ru(){Ue("hudCoins").textContent=pe.coins.toLocaleString(),Ue("hudName").textContent=pe.nickname||"\u6C42\u751F\u5192\u96AA\u8005";let s=Object.values(pe.camp.bag).reduce((o,l)=>o+(Number(l)||0),0);Ue("hudBagCount").textContent=String(s);let e=Ue("hudFriendBadge");if(e){let o=Number(pe.unreadSocial||0);e.textContent=o>9?"9+":String(o),e.style.display=o>0?"inline-block":"none"}let t=Ue("hudRadarCount");if(t){let o=Number(pe.onlineCount||0);t.textContent=o>0?`${o}\u4EBA`:"\u5728\u7DDA"}let n=new Date,i=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,r=Ue("btnDailyClaim");if(r){let o=pe.lastClaimDate===i;r.textContent=o?"\u2705 \u5DF2\u7C3D\u5230":"\u{1FA82} \u7C3D\u5230 +100",r.className=`hud-mini-btn ${o?"done":"ready"}`}let a=Ue("btnReliefClaim");if(a){let o=pe.coins<50;a.textContent=o?"\u{1F6DF} \u9818\u6551\u6FDF +100":"\u{1F6DF} \u6551\u6FDF\u91D1",a.className=`hud-mini-btn ${o?"relief-ready":"done"}`}}function Hi(){Ga();let s=Ue("feedPromptBackdrop"),e=Ue("feedPromptBody");s&&s.classList.remove("active"),e&&(e.innerHTML="")}function ka(){Hi(),hn=null,Ue("modalBackdrop").classList.remove("active"),Ue("modalBody").innerHTML="",Ga()}var au=0;function Oi(s,e,t){au=Date.now(),hn={type:s,title:e,renderFn:t},Ue("modalTitle").textContent=typeof e=="function"?e():e,Ue("modalBackdrop").classList.add("active"),t()}function mi(){hn&&typeof hn.renderFn=="function"&&(typeof hn.title=="function"&&(Ue("modalTitle").textContent=hn.title()),hn.renderFn())}var ir="sweet_potato";function Wp(){Oi("farm",()=>pe.hasSecondFarm()?`${pe.hasGreenhouse()&&pe.hasGreenhouse2()?"\u{1F33F} \u96D9\u5340\u6EAB\u5BA4\u8FB2\u7530":"\u{1F33E} \u96D9\u5340\u8FB2\u7530"}\uFF08\u5171 ${pe.getUnlockedPlotCount()} \u683C\uFF09`:pe.hasGreenhouse()?"\u{1F33F} \u6EAB\u5BA4\u8FB2\u7530\uFF08\u52A0\u901F 35% \xB7 \u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09":"\u{1F331} \u6236\u5916\u8FB2\u5730\uFF08\u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09",()=>{let e=pe.getUnlockedPlotCount(),t=pe.hasGreenhouse(),n=pe.hasSecondFarm(),i=Date.now(),r=Ue("modalBody"),a=Object.values(Nt).map(h=>{let u=pe.getTotalItemCount(`seed_${h.id}`),d=h.seedPrice===0?"\u514D\u8CBB\u7121\u9650":u>0?`\u5EAB\u5B58 ${u}`:`\u{1F4B0}${h.seedPrice}`,p=t?h.growSec*.65:h.growSec;return`
          <button type="button" class="seed-pill ${ir===h.id?"active":""}" data-crop="${h.id}">
            <span>${_t(`seed_${h.id}`,h.icon,"inline")} ${h.name}</span>
            <small>${Qt(p)} \xB7 ${d}</small>
          </button>
        `}).join(""),o=(h,u)=>{if(!pe.isPlotUnlocked(u))return'<div class="plot-card locked"><div>\u{1F512}</div><small>\u672A\u958B\u58BE</small></div>';if(!h.cropId)return`
          <button type="button" class="plot-card empty" data-plant="${u}">
            <div class="plot-icon">\u{1F7EB}</div>
            <div class="plot-title">\u7A7A\u5730 #${u+1}</div>
            <small>\u9EDE\u6B64\u7A2E\u690D</small>
          </button>
        `;let d=Nt[h.cropId],p=pe.getPlotProgress(h,i);return p.state==="ready"?`
          <button type="button" class="plot-card ready" data-harvest="${u}">
            <div class="plot-icon">${_t(`crop_${d.id}`,d.icon,"plot")}</div>
            <div class="plot-title">${d.name}</div>
            <small class="ready-tag">\u2728 \u9EDE\u64CA\u6536\u6210</small>
          </button>
        `:`
        <div class="plot-card growing" data-plot-state="growing" data-plot-idx="${u}">
          <div class="plot-icon">${_t(`crop_${d.id}`,d.icon,"plot")}</div>
          <div class="plot-title">${d.name}</div>
          <div class="mini-bar"><span data-plot-bar="${u}" style="width:${Math.round(p.pct*100)}%"></span></div>
          <small data-plot-rem="${u}">${Qt(p.remSec)}</small>
          ${h.watered?'<span class="watered-badge">\u{1F4A7}\u5DF2\u52A0\u901F</span>':`<button type="button" class="btn-tiny" data-water="${u}">\u{1F4A7}\u6F86\u6C34 -20%</button>`}
        </div>
      `},l=pe.camp.plots.slice(0,12).map((h,u)=>o(h,u)).join(""),c=n?pe.camp.plots.slice(12,24).map((h,u)=>o(h,u+12)).join(""):"";r.innerHTML=`
      <div class="panel-tip">\u9078\u64C7\u4E0A\u65B9\u7A2E\u5B50\uFF0C\u9EDE\u64CA\u4E0B\u65B9\u7A7A\u5730\u7ACB\u5373\u7A2E\u690D\uFF01<b>\u5730\u74DC\u82D7\u6C38\u4E45\u514D\u8CBB</b>\uFF0C\u7834\u7522\u4E5F\u80FD\u96A8\u6642\u6771\u5C71\u518D\u8D77\u3002</div>
      <div class="seed-picker">${a}</div>
      <div class="action-bar">
        <button type="button" class="btn-gold" id="btnHarvestAll">\u{1F33E} \u4E00\u9375\u6536\u6210\u5168\u90E8</button>
        <button type="button" class="btn-secondary" id="btnPlantAll">\u{1F331} \u7A7A\u5730\u5168\u7A2E\u300C${Nt[ir].name}\u300D</button>
      </div>
      ${n?`<div class="section-head">\u{1F33F} \u7B2C\u4E00\u8FB2\u7530\uFF08#1\uFF5E#12${pe.hasGreenhouse()?" \xB7 \u6EAB\u5BA4\u52A0\u901F 35%":""}\uFF09</div>`:""}
      <div class="plots-grid">${l}</div>
      ${n?`<div class="section-head">\u{1F33E} \u7B2C\u4E8C\u8FB2\u7530\uFF08#13\uFF5E#24${pe.hasGreenhouse2()?" \xB7 \u6EAB\u5BA4\u52A0\u901F 35%":""}\uFF09</div><div class="plots-grid">${c}</div>`:""}
    `,r.querySelectorAll("[data-crop]").forEach(h=>{h.onclick=()=>{ir=h.dataset.crop,mi()}}),r.querySelectorAll("[data-plant]").forEach(h=>{h.onclick=()=>pe.plantPlot(Number(h.dataset.plant),ir)}),r.querySelectorAll("[data-water]").forEach(h=>{h.onclick=()=>pe.waterPlot(Number(h.dataset.water))}),r.querySelectorAll("[data-harvest]").forEach(h=>{h.onclick=()=>pe.harvestPlot(Number(h.dataset.harvest))}),Ue("btnHarvestAll").onclick=()=>pe.harvestAllReady(),Ue("btnPlantAll").onclick=()=>{let h=0;for(let u=0;u<24;u++)if(pe.isPlotUnlocked(u)&&!pe.camp.plots[u].cropId)if(pe.plantPlot(u,ir))h++;else break;h===0&&ar("\u{1F331} \u76EE\u524D\u6C92\u6709\u7A7A\u5730\u6216\u91D1\u5E63\u4E0D\u8DB3")}})}function Ga(){rr&&rr.raf&&cancelAnimationFrame(rr.raf),rr=null}function Xp(s){Ga();let e=Bi.find(l=>l.id===s);if(!e||!pe.canCook(e)){pe.cookRecipe(s,!1);return}let t=Ue("feedPromptBackdrop"),n=Ue("feedPromptBody");if(!t||!n){pe.cookRecipe(s,!1);return}Ue("feedPromptTitle").textContent=`\u{1F525} \u6293\u6E96\u706B\u5019\u30FB${e.icon} ${e.name}`,n.innerHTML=`
    <div class="fire-game-box" style="margin-bottom:0;">
      <div class="fire-game-title">\u7784\u6E96\u7DA0\u8272\u5340\u57DF\u8D77\u934B\uFF0C\u53EF\u5F97 +25% \u5B8C\u7F8E\u5C0F\u8CBB\uFF01</div>
      <div class="fire-track"><div class="fire-sweet"></div><div class="fire-cursor" id="fireCursor"></div></div>
      <div style="display:flex;gap:8px;margin-top:4px;">
        <button type="button" class="btn-secondary btn-sm" id="btnCancelFire">\u53D6\u6D88</button>
        <button type="button" class="btn-gold full" id="btnHitFire" style="flex:1;">\u{1F525} \u5C31\u662F\u73FE\u5728\u30FB\u8D77\u934B\uFF01</button>
      </div>
    </div>
  `,t.classList.add("active");let i=performance.now(),r={pos:0,raf:0};rr=r;let a=l=>{r.pos=(Math.sin((l-i)/1e3*1.45*Math.PI)+1)/2;let c=Ue("fireCursor");c&&(c.style.left=`${r.pos*100}%`),r.raf=requestAnimationFrame(a)};r.raf=requestAnimationFrame(a);let o=Ue("btnCancelFire");o&&(o.onclick=Hi),Ue("btnHitFire").onclick=()=>{let l=r.pos>=.38&&r.pos<=.62;Hi(),pe.cookRecipe(s,l)}}function jp(){pe.hasUpgrade("kitchen")||(bs="campfire"),Oi("campfire","\u{1F525} \u71DF\u706B\u8207\u6599\u7406\u52A0\u5DE5\u53F0",()=>{let s=Ue("modalBody"),e=pe.hasUpgrade("kitchen"),t=Bi.filter(i=>i.station===bs);s.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${bs==="campfire"?"active":""}" data-st="campfire">\u{1F525} \u71DF\u706B\u76F4\u70E4\uFF08\u514D\u8CBB\uFF09</button>
        <button type="button" class="subtab ${bs==="kitchen"?"active":""}" data-st="kitchen">\u{1F372} \u9032\u968E\u6599\u7406\u53F0 ${e?"":"\u{1F512}"}</button>
      </div>
      ${bs==="kitchen"&&!e?`<div class="lock-banner"><div>\u{1F512} \u5C1A\u672A\u89E3\u9396\u6599\u7406\u53F0\uFF01\u89E3\u9396\u5F8C\u53EF\u88FD\u4F5C\u9AD8\u50F9\u6FC3\u6E6F\u3001\u70E4\u9D28\u3001\u7159\u71FB\u57F9\u6839\u3001\u725B\u6392\u8207 580 \u5E63\u8907\u5408\u6599\u7406\u3002</div><button type="button" class="btn-gold" id="btnQuickUnlockKitchen">\u89E3\u9396\u6599\u7406\u53F0\uFF08\u{1F4B0} ${Kn.find(i=>i.id==="kitchen")?.price??450} \u5E63\uFF09</button></div>`:""}
      <div class="recipe-list">
        ${t.map(i=>{let r=Object.entries(i.ingredients).map(([o,l])=>`<span class="${pe.getTotalItemCount(o)>=l?"ok":"lack"}">${_t(o,nt[o].icon,"xs")} ${nt[o].name} ${pe.getTotalItemCount(o)}/${l}</span>`).join(" \uFF0B "),a=pe.canCook(i);return`
              <div class="recipe-card">
                <div class="recipe-main">
                  <div class="recipe-title">${_t(i.id,i.icon,"sm")} ${i.name} <span class="price-tag">\u8CE3 \u{1F4B0}${i.sellPrice}</span></div>
                  <div class="recipe-desc">${i.desc}</div>
                  <div class="recipe-ing">${r}</div>
                </div>
                <div class="recipe-btns">
                  <button type="button" class="btn-primary btn-sm" data-cook="${i.id}" ${a?"":"disabled"}>\u4E00\u9375\u505A</button>
                  <button type="button" class="btn-gold btn-sm" data-fire="${i.id}" ${a?"":"disabled"}>\u{1F525}\u6293\u706B\u5019</button>
                </div>
              </div>
            `}).join("")}
      </div>
    `,s.querySelectorAll("[data-st]").forEach(i=>{i.onclick=()=>{bs=i.dataset.st,Ga(),mi()}});let n=Ue("btnQuickUnlockKitchen");n&&(n.onclick=()=>pe.buyUpgrade("kitchen")),s.querySelectorAll("[data-cook]").forEach(i=>{i.onclick=()=>pe.cookRecipe(i.dataset.cook,!1)}),s.querySelectorAll("[data-fire]").forEach(i=>{i.onclick=()=>Xp(i.dataset.fire)})})}var sr=1;function $p(){Oi("animals",()=>pe.hasSecondPen()?`\u{1F31F} \u96D9\u5340\u52D5\u7269\u7267\u5834\uFF08\u5171 ${pe.getPenCapacity()} \u96BB\uFF09`:pe.hasNursery()?"\u{1F31F} \u6046\u6EAB\u751F\u614B\u7267\u5834\uFF08\u5B75\u5316\u30FB\u6210\u9577\u52A0\u901F 35%\uFF09":"\u{1F95A} \u5B75\u86CB\u5DE2\u8207\u52D5\u7269\u7267\u5834",()=>{let e=Ue("modalBody"),t=Date.now(),n=pe.hasSecondPen();n||(sr=1);let i=pe.hasNursery(),r=pe.hasNursery2(),a=pe.getPenSlotsUsed(1),o=pe.getPen1Capacity(),l=pe.getPenSlotsUsed(2),c=pe.getPen2Capacity(),h=Object.values(Mt).map(d=>({a:d,count:pe.getTotalItemCount(`egg_${d.id}`)})).filter(d=>d.count>0),u=(d,p)=>{let f=pe.camp.animals.filter(m=>(m.pen||1)===d),g=[];for(let m=0;m<9;m++)if(m<f.length){let _=f[m],y=Mt[_.animalId],v=pe.getAnimalProgress(_,t),E=pe.getByproductProgress(_,t),M=Math.round((v.boost||0)*100),x=y.favCrop?Nt[y.favCrop]:null;g.push(`
            <div class="ranch-cell occupied ${v.ready?"ready":""}">
              <div class="ranch-cell-top">
                <span class="ranch-cell-name">${y.name}</span>
                ${_.fedCount>0?`<span class="ranch-cell-boost">\u26A1${M}%</span>`:x&&!v.ready?`<span class="ranch-cell-fav" title="\u6700\u611B ${x.name}">\u{1F496}${_t(`crop_${x.id}`,x.icon,"xs")}</span>`:""}
              </div>
              <div class="ranch-cell-icon">${_t(`egg_${y.id}`,y.animalIcon,"plot")}</div>
              <div class="mini-bar"><span data-ani-bar="${_.uid}" style="width:${Math.round(v.pct*100)}%"></span></div>
              <small class="ranch-cell-rem" data-ani-rem="${_.uid}">${v.ready?"\u2728\u53EF\u52A0\u5DE5":Qt(v.remSec)}</small>
              ${E?`<div class="mini-bar"><span data-prod-bar="${_.uid}" style="width:${Math.round(E.pct*100)}%;background:#f59e0b;"></span></div>
                     <small class="ranch-cell-rem" data-prod-rem="${_.uid}">${E.ready?`\u2728${_t(E.byproduct.id,E.byproduct.icon,"xs")}\u53EF\u6536`:`${_t(E.byproduct.id,E.byproduct.icon,"xs")} ${Qt(E.remSec)}`}</small>`:""}
              <div class="ranch-cell-actions">
                ${!v.ready&&_.fedCount===0?`<button type="button" class="btn-secondary btn-xs" data-feed="${_.uid}">\u{1F955}\u9935</button>`:""}
                ${E?`<button type="button" class="btn-gold btn-xs" data-prod="${_.uid}" ${E.ready?"":"disabled"}>\u{1F9FA}\u6536</button>`:""}
                ${v.ready?`<button type="button" class="btn-primary btn-xs" data-meat="${_.uid}">\u{1F4E6}\u52A0\u5DE5</button>`:""}
              </div>
            </div>
          `)}else m<p?g.push('<div class="ranch-cell empty"><span>\u{1F43E}</span><small>\u7A7A\u6B04\u4F4D</small></div>'):g.push('<div class="ranch-cell locked"><span>\u{1F512}</span><small>\u672A\u64F4\u5EFA</small></div>');return`<div class="ranch-grid-3x3">${g.join("")}</div>`};e.innerHTML=`
      <div class="section-head">\u{1FABA} \u653E\u5165\u52D5\u7269\u86CB\u5B75\u5316</div>
      ${n?`<div class="subtabs" style="margin-bottom:8px;">
              <button type="button" class="subtab ${sr===1?"active":""}" data-pen="1">\u{1F3E1} \u653E\u5165\u7B2C\u4E00\u7267\u5834 (${a}/${o})</button>
              <button type="button" class="subtab ${sr===2?"active":""}" data-pen="2">\u{1F3E1}\u2728 \u653E\u5165\u7B2C\u4E8C\u7267\u5834 (${l}/${c})</button>
            </div>`:""}
      <div class="chip-row wrap">
        ${h.length>0?h.map(({a:d,count:p})=>`<button type="button" class="btn-secondary" data-incubate="${d.id}">${_t(`egg_${d.id}`,d.icon,"inline")} \u5B75\u5316 ${d.eggName}\uFF08\u6301\u6709 ${p}\uFF09</button>`).join(""):'<span class="muted">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u52D5\u7269\u86CB\uFF0C\u8ACB\u5230\u300C\u2693 \u78BC\u982D\u5546\u5E97\u300D\u8CFC\u8CB7\uFF01</span>'}
      </div>
      <div class="section-head">\u23F3 \u5B75\u5316\u4E2D\uFF08${pe.camp.incubators.length}\uFF09</div>
      <div class="card-list">
        ${pe.camp.incubators.length===0?'<div class="muted">\u5B75\u86CB\u5DE2\u76EE\u524D\u7A7A\u7A7A\u7684\u3002</div>':pe.camp.incubators.map(d=>{let p=Mt[d.animalId],f=pe.getEggProgress(d,t);return`
                    <div class="item-row">
                      <div>
                        ${n?`<span class="tag-boost">${d.pen===2?"\u7B2C\u4E8C\u7267\u5834":"\u7B2C\u4E00\u7267\u5834"}</span> `:""}<b>${_t(`egg_${p.id}`,p.icon,"inline")} ${p.eggName}</b>
                        <div class="mini-bar"><span data-egg-bar="${d.uid}" style="width:${Math.round(f.pct*100)}%"></span></div>
                        <small data-egg-rem="${d.uid}">${f.ready?"\u2728 \u5DF2\u6E96\u5099\u7834\u6BBC\uFF01":`\u5269\u9918 ${Qt(f.remSec)}`}</small>
                      </div>
                      <button type="button" class="btn-gold btn-sm" data-hatch="${d.uid}" ${f.ready?"":"disabled"}>\u{1F423} \u7834\u6BBC</button>
                    </div>
                  `}).join("")}
      </div>
      <div class="section-head">\u{1F3E1} \u7B2C\u4E00\u7267\u5834\uFF08${a}/${o}\uFF09${i?" \xB7 \u{1F31F}\u52A0\u901F35%":""}</div>
      ${u(1,o)}
      ${n?`<div class="section-head">\u{1F3E1}\u2728 \u7B2C\u4E8C\u7267\u5834\uFF08${l}/${c}\uFF09${r?" \xB7 \u{1F31F}\u52A0\u901F35%":""}</div>
             ${u(2,c)}`:""}
    `,e.querySelectorAll("[data-pen]").forEach(d=>{d.onclick=()=>{sr=Number(d.dataset.pen),mi()}}),e.querySelectorAll("[data-incubate]").forEach(d=>{d.onclick=()=>pe.startIncubate(d.dataset.incubate,n?sr:1)}),e.querySelectorAll("[data-hatch]").forEach(d=>{d.onclick=()=>pe.hatchEgg(d.dataset.hatch)}),e.querySelectorAll("[data-feed]").forEach(d=>{d.onclick=()=>qp(d.dataset.feed)}),e.querySelectorAll("[data-prod]").forEach(d=>{d.onclick=()=>pe.collectByproduct(d.dataset.prod)}),e.querySelectorAll("[data-meat]").forEach(d=>{d.onclick=()=>pe.processAnimalToMeat(d.dataset.meat)})})}function qp(s){let e=pe.camp.animals.find(h=>h.uid===s);if(!e||e.fedCount>0)return;let t=Date.now(),n=pe.getAnimalProgress(e,t);if(n.ready)return;let i=Object.values(Nt).filter(h=>pe.getTotalItemCount(`crop_${h.id}`)>0);if(i.length===0){pe.toast("\u{1F331} \u80CC\u5305\u8207\u5132\u7269\u7BB1\u90FD\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01");return}let r=Mt[e.animalId],a=Math.max(0,(t-e.bornAt)/1e3);Ue("feedPromptTitle").textContent=`\u{1F955} \u9935\u98DF ${r.animalIcon} ${r.name}`;let o=Ue("feedPromptBody"),l=r.favCrop?Nt[r.favCrop]:null;o.innerHTML=`
    <div class="panel-tip">
      \u8ACB\u9078\u64C7\u8981\u9935\u98DF\u7684\u8FB2\u4F5C\u7269\uFF01${l?`<b>${_t(`egg_${r.id}`,r.animalIcon,"xs")} ${r.name} \u6700\u611B ${_t(`crop_${l.id}`,l.icon,"xs")} ${l.name}</b>\uFF08\u52A0\u901F\u6548\u679C <b>1.5 \u500D</b>\uFF09`:"\u4F5C\u7269\u50F9\u503C\u8D8A\u9AD8\uFF0C\u52D5\u7269\u6210\u9577\u901F\u5EA6\u63D0\u5347\u8D8A\u591A"}\uFF08\u76EE\u524D\u5269\u9918 <b>${Qt(n.remSec)}</b>\uFF09\u3002
    </div>
    <div class="card-list">
      ${i.map(h=>{let u=pe.getTotalItemCount(`crop_${h.id}`),d=r.favCrop===h.id,p=d?Math.min(.9,(h.feedBoost||0)*1.5):h.feedBoost||0,f=Math.round(p*100),g=(e.pen===2?pe.hasNursery2():pe.hasNursery())?.65:1,m=r.growSec*g*Math.max(.1,1-p),_=Math.max(0,m-a),y=_<=0?"\u2728 \u7ACB\u5373\u9577\u5927\uFF01":`\u5269\u9918 ${Qt(_)}`;return`
            <div class="item-row">
              <div>
                <b>${_t(`crop_${h.id}`,h.icon,"inline")} ${h.name}</b> ${d?'<span class="tag-boost">\u{1F496} \u6700\u611B x1.5</span>':""} <span class="muted">\u5EAB\u5B58 x${u} \xB7 \u50F9\u503C \u{1F4B0}${h.sellPrice}</span>
                <div class="recipe-desc"><span class="tag-boost">\u26A1 \u6210\u9577\u52A0\u901F ${f}%</span> \xB7 \u9935\u98DF\u5F8C ${y}</div>
              </div>
              <button type="button" class="btn-gold btn-sm" data-feed-crop="${h.id}">\u9935\u98DF ${_t(`crop_${h.id}`,h.icon,"xs")}</button>
            </div>
          `}).join("")}
    </div>
    <div class="feed-prompt-actions">
      <button type="button" id="feedPromptCancel" class="btn-secondary btn-sm">\u53D6\u6D88</button>
    </div>
  `,o.querySelectorAll("[data-feed-crop]").forEach(h=>{h.onclick=()=>{pe.feedAnimal(s,h.dataset.feedCrop),Hi()}});let c=Ue("feedPromptCancel");c&&(c.onclick=Hi),Ue("feedPromptBackdrop").classList.add("active")}function Yp(){Rn=null,Ct=1,Oi("merchant",()=>`\u2693 \u78BC\u982D\u5546\u5E97 \xB7 \u{1F4B0} ${pe.coins}`,()=>{let s=Ue("modalBody"),e="",t=[...Object.values(Mt).map(l=>({id:`egg_${l.id}`,icon:l.icon,name:l.eggName,price:l.eggPrice,desc:`\u5B75 ${Qt(l.hatchSec*(pe.hasNursery()?.65:1))} \xB7 \u7522 ${l.meatName}`})),...Object.values(Nt).map(l=>({id:`seed_${l.id}`,icon:l.icon,name:l.seedName,price:l.seedPrice,desc:`\u6210\u9577 ${Qt(l.growSec)} \xB7 \u552E\u50F9 \u{1F4B0}${l.sellPrice}`}))],n=Object.entries(pe.camp.bag).filter(([l,c])=>c>0&&nt[l]&&nt[l].sellPrice>0).map(([l,c])=>({id:l,icon:nt[l].icon,name:nt[l].name,price:nt[l].sellPrice,maxQty:c,desc:`\u80CC\u5305\u6301\u6709 ${c} \u500B`})),i=(l,c)=>{if(!l)return`<div class="rpg-float-bar empty">\u{1F446} \u9EDE\u64CA\u4E0A\u65B9\u4EFB\u4E00\u683C\u7269\u54C1\uFF0C\u67E5\u770B\u55AE\u50F9\u4E26\u9078\u64C7\u6578\u91CF${c==="buy"?"\u8CFC\u8CB7":"\u8CA9\u552E"}</div>`;let h=c==="sell"?l.maxQty:99;Ct>h&&(Ct=h),Ct<1&&(Ct=1);let u=l.price*Ct,d=l.price===0?"\u514D\u8CBB":`\u{1F4B0}${l.price}`,p=c==="sell"?l.maxQty>=Ct:pe.coins>=u;return`
        <div class="rpg-float-bar">
          <div class="rpg-float-top">
            <div class="rpg-float-info">
              <span class="rpg-float-icon">${_t(l.id,l.icon)}</span>
              <div>
                <div class="rpg-float-name">${l.name} <span class="rpg-unit-tag">\u55AE\u50F9 ${d}</span></div>
                <div class="rpg-float-desc">${l.desc}</div>
              </div>
            </div>
            <button type="button" class="rpg-float-close" id="btnShopDeselect" aria-label="\u53D6\u6D88\u9078\u53D6">\u2715</button>
          </div>
          <div class="rpg-float-actions">
            <div class="rpg-qty-ctrl">
              <button type="button" class="rpg-qty-btn" id="btnShopMinus" data-hold="1" aria-label="\u6E1B\u5C11\u6578\u91CF">\uFF0D</button>
              <span class="rpg-qty-val" id="shopQtyVal">${Ct}</span>
              <button type="button" class="rpg-qty-btn" id="btnShopPlus" data-hold="1" aria-label="\u589E\u52A0\u6578\u91CF">\uFF0B</button>
            </div>
            <button type="button" class="${c==="buy"?"btn-primary":"btn-gold"} rpg-act-btn" id="btnShopAction" ${p?"":"disabled"}>
              ${c==="buy"?`\u8CFC\u8CB7 (${u===0?"\u514D\u8CBB":`\u{1F4B0}${u}`})`:`\u8CA9\u552E (+\u{1F4B0}${u})`}
            </button>
          </div>
        </div>
      `};if(Tn==="buy"){let l=t.find(c=>c.id===Rn)||null;e=`
        <div class="rpg-shop-grid">
          ${t.map(c=>`
            <button type="button" class="rpg-slot ${Rn===c.id?"selected":""}" data-slot="${c.id}">
              <span class="rpg-slot-icon">${_t(c.id,c.icon)}</span>
              <span class="rpg-slot-name">${c.name}</span>
            </button>
          `).join("")}
        </div>
        ${i(l,"buy")}
      `}else if(Tn==="sell"){let l=n.reduce((h,u)=>h+u.price*u.maxQty,0),c=n.find(h=>h.id===Rn)||null;Rn&&!c&&(Rn=null,Ct=1),e=`
        <div class="action-bar">
          <button type="button" class="btn-gold full" id="btnSellAll" ${l>0?"":"disabled"}>\u{1F4B0} \u4E00\u9375\u8CE3\u51FA\u5168\u90E8\uFF08\u5171 +${l} \u5E63\uFF09</button>
        </div>
        ${n.length===0?'<div class="muted" style="padding:18px 8px;text-align:center;">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u53EF\u8CA9\u552E\u7684\u6210\u54C1\uFF0C\u5148\u53BB\u7A2E\u83DC\u3001\u990A\u52D5\u7269\u6216\u71DF\u706B\u6599\u7406\u5427\uFF01</div>':`
              <div class="rpg-shop-grid">
                ${n.map(h=>`
                  <button type="button" class="rpg-slot ${Rn===h.id?"selected":""}" data-slot="${h.id}">
                    <span class="rpg-slot-qty">x${h.maxQty}</span>
                    <span class="rpg-slot-icon">${_t(h.id,h.icon)}</span>
                    <span class="rpg-slot-name">${h.name}</span>
                  </button>
                `).join("")}
              </div>
              ${i(c,"sell")}
            `}
      `}else e=`
        <div class="card-list">
          ${Xl.map(l=>{let c=l.steps.map(M=>Kn.find(x=>x.id===M)).filter(Boolean),h=c.filter(M=>pe.hasUpgrade(M.id)).length,u=c.length,d=c.find(M=>!pe.hasUpgrade(M.id))||null,p=h>0?c[h-1]:null,f=u>1,g=d||p,_=(d&&d.requires?Array.isArray(d.requires)?d.requires:[d.requires]:[]).filter(M=>!pe.hasUpgrade(M)),y=_.length>0,v=_.map(M=>Kn.find(x=>x.id===M)?.name||M).join("\u3001"),E=Math.round(h/Math.max(1,u)*100);return`
              <div class="item-row">
                <div style="flex:1;min-width:0;">
                  <b>${g?g.icon:l.icon} ${f?l.name:g.name}</b>
                  ${f?`<span class="tag-boost">Lv.${h}/${u}</span>`:""}
                  ${f&&d?`<div class="recipe-desc">\u4E0B\u4E00\u968E\uFF1A<b>${d.name}</b></div>`:""}
                  ${f&&!d&&p?`<div class="recipe-desc">\u5DF2\u9054\u6210\u6700\u9AD8\u968E\uFF1A<b>${p.name}</b></div>`:""}
                  ${y?`<div class="recipe-desc" style="color:#fca5a5;">\u{1F512} \u9700\u524D\u7F6E\uFF1A${v}</div>`:""}
                  <small>${g?g.desc:""}</small>
                  ${f?`<div class="mini-bar" style="margin-top:5px;"><span style="width:${E}%"></span></div>`:""}
                </div>
                <button type="button" class="${d?"btn-gold":"btn-secondary"} btn-sm" ${d?`data-up="${d.id}"`:""} ${!d||y?"disabled":""}>
                  ${d?y?"\u{1F512} \u672A\u89E3\u9396":`\u{1F4B0} ${d.price}`:f?"\u2705 \u5DF2\u6EFF\u7D1A":"\u2705 \u5DF2\u5B8C\u6210"}
                </button>
              </div>
            `}).join("")}
        </div>
      `;s.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${Tn==="buy"?"active":""}" data-mtab="buy">\u8CFC\u8CB7</button>
        <button type="button" class="subtab ${Tn==="sell"?"active":""}" data-mtab="sell">\u8CA9\u552E</button>
        <button type="button" class="subtab ${Tn==="upgrades"?"active":""}" data-mtab="upgrades">\u5347\u7D1A</button>
      </div>
      ${e}
    `,s.querySelectorAll("[data-mtab]").forEach(l=>{l.onclick=()=>{Tn=l.dataset.mtab,Rn=null,Ct=1,mi()}}),s.querySelectorAll("[data-slot]").forEach(l=>{l.onclick=()=>{Rn=l.dataset.slot,Ct=1,mi()}});let a=(Tn==="buy"?t:n).find(l=>l.id===Rn)||null;if(a){let l=Tn==="sell"?a.maxQty:99,c=()=>{let p=Ue("shopQtyVal"),f=Ue("btnShopAction");if(p&&(p.textContent=String(Ct)),f){let g=a.price*Ct;f.textContent=Tn==="buy"?`\u8CFC\u8CB7 (${g===0?"\u514D\u8CBB":`\u{1F4B0}${g}`})`:`\u8CA9\u552E (+\u{1F4B0}${g})`,f.disabled=Tn==="sell"?a.maxQty<Ct:pe.coins<g}},h=(p,f)=>{if(!p)return;let g=null,m=null,_=()=>{let v=Math.max(1,Math.min(l,Ct+f));v!==Ct&&(Ct=v,c())},y=()=>{clearTimeout(g),clearInterval(m),g=null,m=null};p.addEventListener("pointerdown",v=>{v.pointerType==="mouse"&&v.button!==0||(v.preventDefault(),y(),_(),g=setTimeout(()=>{m=setInterval(_,70)},300))}),["pointerup","pointercancel","pointerleave"].forEach(v=>p.addEventListener(v,y))};h(Ue("btnShopMinus"),-1),h(Ue("btnShopPlus"),1);let u=Ue("btnShopDeselect");u&&(u.onclick=()=>{Rn=null,Ct=1,mi()});let d=Ue("btnShopAction");d&&(d.onclick=()=>{Tn==="buy"?pe.buyItem(a.id,Ct):pe.sellItem(a.id,Ct)})}let o=Ue("btnSellAll");o&&(o.onclick=()=>pe.sellAllProduce()),s.querySelectorAll("[data-up]").forEach(l=>{l.onclick=()=>pe.buyUpgrade(l.dataset.up)})})}function ou(){Oi("chest",()=>`\u{1F4E6} \u5E33\u7BF7\u5132\u7269\u7BB1\uFF08${pe.getTotalChestCount()} / ${pe.getChestCapacity()}\uFF09`,()=>{let s=Ue("modalBody"),e=Object.entries(pe.camp.bag).filter(([a,o])=>o>0&&nt[a]),t=Object.entries(pe.camp.chest).filter(([a,o])=>o>0&&nt[a]),n=pe.getTentAccumulatedIncome();s.innerHTML=`
      <div class="item-row" style="margin-bottom:10px;background:rgba(245,158,11,0.12);border-color:rgba(251,191,36,0.35);">
        <div style="flex:1;min-width:0;">
          <b>\u26FA Lv.${n.level} ${n.name}</b>
          <small style="display:block;">
            ${n.incomePerHour>0?`\u56FA\u5B9A\u6536\u76CA\uFF1A<b>+${n.incomePerHour} \u5E63/\u6642</b>\uFF08\u4E0A\u9650 ${n.maxCoins} \u5E63\uFF09\uFF5C\u5168\u7522\u7269\u552E\u50F9 <b>+${n.sellBonusPct}%</b>`:"\u76EE\u524D\u70BA\u57FA\u790E\u5E33\u7BF7\uFF1B\u524D\u5F80\u78BC\u982D\u5546\u5E97\u5347\u7D1A\u81F3 Lv.2 \u5373\u53EF\u958B\u555F\u56FA\u5B9A\u6536\u76CA\u8207\u552E\u50F9\u52A0\u6210\uFF01"}
          </small>
        </div>
        <div style="display:flex;flex-direction:column;gap:5px;align-items:flex-end;flex-shrink:0;">
          <button type="button" id="btnEnterTentDecor" class="btn-primary btn-sm">\u{1F6CB}\uFE0F \u9032\u5165\u5BA4\u5167\u88DD\u6F62</button>
          ${n.incomePerHour>0?`<button type="button" id="btnClaimTentIncome" class="btn-gold btn-sm" ${n.coins<=0?"disabled":""}>\u{1F4B0} \u9818\u53D6 ${n.coins} \u5E63</button>`:""}
        </div>
      </div>
      <div class="two-col">
        <div>
          <div class="section-head">\u{1F392} \u96A8\u8EAB\u80CC\u5305\uFF08\u9EDE\u64CA\u5B58\u5165\uFF09</div>
          <div class="card-list">
            ${e.length===0?'<div class="muted">\u80CC\u5305\u7A7A\u7A7A\u7684</div>':e.map(([a,o])=>`<div class="item-row"><span>${_t(a,nt[a].icon,"sm")} ${nt[a].name} x${o}</span><button type="button" class="btn-secondary btn-sm" data-put="${a}">\u5B58\u5165 \u2192</button></div>`).join("")}
          </div>
        </div>
        <div>
          <div class="section-head">\u{1F4E6} \u5132\u7269\u7BB1\uFF08\u9EDE\u64CA\u53D6\u51FA\uFF09</div>
          <div class="card-list">
            ${t.length===0?'<div class="muted">\u5132\u7269\u7BB1\u76EE\u524D\u6C92\u6709\u7269\u54C1</div>':t.map(([a,o])=>`<div class="item-row"><span>${_t(a,nt[a].icon,"sm")} ${nt[a].name} x${o}</span><button type="button" class="btn-primary btn-sm" data-take="${a}">\u2190 \u53D6\u51FA</button></div>`).join("")}
          </div>
        </div>
      </div>
    `;let i=Ue("btnEnterTentDecor");i&&(i.onclick=()=>{ka(),Jn&&Jn.setMode("tent")});let r=Ue("btnClaimTentIncome");r&&(r.onclick=()=>pe.claimTentIncome()),s.querySelectorAll("[data-put]").forEach(a=>{a.onclick=()=>pe.moveToChest(a.dataset.put,1)}),s.querySelectorAll("[data-take]").forEach(a=>{a.onclick=()=>pe.takeFromChest(a.dataset.take,1)})})}function Zp(){Oi("bag","\u{1F392} \u96A8\u8EAB\u80CC\u5305\u8207\u7D71\u8A08",()=>{let s=Ue("modalBody"),e=Object.entries(pe.camp.bag).filter(([n,i])=>i>0&&nt[n]),t=pe.camp.stats;s.innerHTML=`
      <div class="stats-strip">
        <span>\u{1F4B0} \u7D2F\u8A08\u8CFA\u53D6 <b>${t.totalEarned}</b> \u5E63</span>
        <span>\u{1F33E} \u6536\u6210 <b>${t.harvestedCrops}</b></span>
        <span>\u{1F373} \u6599\u7406 <b>${t.cookedDishes}</b></span>
        <span>\u{1F43E} \u990A\u6B96 <b>${t.raisedAnimals}</b></span>
      </div>
      <div class="card-list">
        ${e.length===0?'<div class="muted">\u80CC\u5305\u76EE\u524D\u7A7A\u7A7A\u7684\uFF0C\u53BB\u8FB2\u5730\u7A2E\u514D\u8CBB\u5730\u74DC\u5427\uFF01</div>':e.map(([n,i])=>`<div class="item-row"><span>${_t(n,nt[n].icon,"sm")} <b>${nt[n].name}</b> x${i}</span><span class="muted">${nt[n].sellPrice>0?`\u53EF\u8CE3 \u{1F4B0}${nt[n].sellPrice}/\u500B`:"\u6750\u6599\uFF0F\u6D88\u8017\u54C1"}</span></div>`).join("")}
      </div>
    `})}function Jp(){Oi("airship","\u{1F388} \u98DB\u8247\u78BC\u982D\u30FB\u9EDE\u64CA\u6982\u5FF5\u5716\u642D\u4E58\u98DB\u8247",()=>{let s=Ue("modalBody"),e=[{floor:"1F",name:"\u6C42\u751F\u71DF\u5730",img:"assets/camp_1f.jpg",current:!0},{floor:"2F",name:"\u6D6E\u7A7A\u62C9\u5BC6\u5CF6",img:"assets/rummikub_2f.jpg",current:!1},{floor:"3F",name:"\u9F8D\u9580\u7AF6\u6280\u5CF6",img:"assets/dragongate_3f.jpg",current:!1},{floor:"4F",name:"\u8FF7\u9727\u6578\u7368\u53E4\u5CF6",img:"assets/sudoku_4f.jpg",current:!1}];s.innerHTML=`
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
    `,s.querySelectorAll("[data-fly]").forEach(t=>{t.onclick=()=>{let n=t.getAttribute("data-fly");if(ka(),n==="1F"){ar("\u4F60\u76EE\u524D\u5C31\u5728\u6C42\u751F\u71DF\u5730\u56C9\uFF01");return}pe.flyToFloor(n)}})})}function Kp(s){s==="tent"?ou():s==="farm"?Wp():s==="campfire"?jp():s==="animals"?$p():s==="merchant"?Yp():s==="airship"&&Jp()}window.addEventListener("DOMContentLoaded",()=>{Jn=new Oa(Ue("campCanvas"),Ue("worldLabels"),pe,{onZoneInteract:Kp,onTentObjectClick:r=>{r==="chest"&&ou()}}),ru(),setTimeout(()=>{["assets/camp_1f.jpg","assets/rummikub_2f.jpg","assets/dragongate_3f.jpg","assets/sudoku_4f.jpg"].forEach(r=>{let a=new Image;a.decoding="async",a.src=r,typeof a.decode=="function"&&a.decode().catch(()=>{})})},500),Ue("btnOpenAccount").onclick=()=>pe.openHubModal("player"),Ue("btnDailyClaim").onclick=()=>pe.claimDaily(),Ue("btnReliefClaim").onclick=()=>pe.claimRelief(),Ue("btnOpenFriends").onclick=()=>pe.openHubModal("friends"),Ue("btnOpenRadar").onclick=()=>pe.openHubModal("radar"),Ue("btnOpenBag").onclick=()=>Zp(),Ue("modalClose").onclick=ka;let s=!1;Ue("modalBackdrop").addEventListener("pointerdown",r=>{s=r.target===Ue("modalBackdrop")}),Ue("modalBackdrop").addEventListener("click",r=>{s&&r.target===Ue("modalBackdrop")&&Date.now()-au>250&&ka(),s=!1}),Ue("feedPromptClose").onclick=Hi;let e=!1;Ue("feedPromptBackdrop").addEventListener("pointerdown",r=>{e=r.target===Ue("feedPromptBackdrop")}),Ue("feedPromptBackdrop").addEventListener("click",r=>{e&&r.target===Ue("feedPromptBackdrop")&&Hi(),e=!1});let t=r=>{if(!r)return;let a=null;r._suppressNativeClickUntil=0,r.addEventListener("pointerdown",o=>{if(o.pointerType==="mouse"&&o.button!==0)return;let l=o.target&&o.target.closest?o.target.closest("button:not(:disabled)"):null;if(!l||l.dataset.hold||!r.contains(l)){a=null;return}a={id:o.pointerId,x:o.clientX,y:o.clientY,at:Date.now()}}),r.addEventListener("pointercancel",()=>{a=null}),r.addEventListener("pointerup",o=>{if(!a||a.id!==o.pointerId)return;let l=o.clientX-a.x,c=o.clientY-a.y,h=Date.now()-a.at;if(a=null,Math.hypot(l,c)>14||h>600)return;let u=document.elementFromPoint(o.clientX,o.clientY)||o.target,d=u&&u.closest?u.closest("button:not(:disabled)"):null;!d||!r.contains(d)||(r._suppressNativeClickUntil=Date.now()+350,d.click())}),r.addEventListener("click",o=>{o.isTrusted&&Date.now()<(r._suppressNativeClickUntil||0)&&(o.preventDefault(),o.stopImmediatePropagation(),r._suppressNativeClickUntil=0)},!0)};t(Ue("modalBody")),t(Ue("feedPromptBody"));let n=0;pe.onChange(()=>{ru(),Jn&&(Jn.applySkyMode(pe.skyMode),n||(n=requestAnimationFrame(()=>{n=0,Jn&&Jn.syncFromState()}))),mi()});let i="";setInterval(()=>{let r=Date.now(),a=pe.camp.plots.filter(u=>pe.isPlotUnlocked(u.index)&&u.cropId&&pe.getPlotProgress(u,r).state==="ready").map(u=>u.index),o=pe.camp.incubators.filter(u=>pe.getEggProgress(u,r).ready).map(u=>u.uid),l=pe.camp.animals.filter(u=>pe.getAnimalProgress(u,r).ready).map(u=>u.uid),c=pe.camp.animals.filter(u=>pe.getByproductProgress(u,r)?.ready).map(u=>u.uid),h=`${a.join(",")}|${o.join(",")}|${l.join(",")}|${c.join(",")}`;if(h!==i&&(i=h,Jn&&Jn.syncFromState(),hn&&["farm","animals"].includes(hn.type))){mi();return}if(hn&&hn.type==="farm")for(let u=0;u<24;u++){if(!pe.isPlotUnlocked(u))continue;let d=pe.camp.plots[u];if(!d||!d.cropId)continue;let p=pe.getPlotProgress(d,r),f=document.querySelector(`[data-plot-bar="${u}"]`),g=document.querySelector(`[data-plot-rem="${u}"]`);f&&(f.style.width=`${Math.round(p.pct*100)}%`),g&&(g.textContent=Qt(p.remSec))}else hn&&hn.type==="animals"&&(pe.camp.incubators.forEach(u=>{let d=pe.getEggProgress(u,r),p=document.querySelector(`[data-egg-bar="${u.uid}"]`),f=document.querySelector(`[data-egg-rem="${u.uid}"]`);p&&(p.style.width=`${Math.round(d.pct*100)}%`),f&&!d.ready&&(f.textContent=`\u5269\u9918 ${Qt(d.remSec)}`)}),pe.camp.animals.forEach(u=>{let d=pe.getAnimalProgress(u,r),p=document.querySelector(`[data-ani-bar="${u.uid}"]`),f=document.querySelector(`[data-ani-rem="${u.uid}"]`);p&&(p.style.width=`${Math.round(d.pct*100)}%`),f&&!d.ready&&(f.textContent=Qt(d.remSec));let g=pe.getByproductProgress(u,r);if(g){let m=document.querySelector(`[data-prod-bar="${u.uid}"]`),_=document.querySelector(`[data-prod-rem="${u.uid}"]`);m&&(m.style.width=`${Math.round(g.pct*100)}%`),_&&!g.ready&&(_.innerHTML=`${_t(g.byproduct.id,g.byproduct.icon,"xs")} ${Qt(g.remSec)}`)}}))},1e3)});})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
