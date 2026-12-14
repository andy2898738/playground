(()=>{var dr=[{id:"furn_bed",name:"\u6696\u85CD\u7761\u888B\u5E8A",icon:"\u{1F6CF}\uFE0F",price:0,desc:"\u521D\u671F\u8D08\u9001\u7684\u8212\u9069\u6C42\u751F\u7761\u888B\u3002"},{id:"furn_rug",name:"\u6696\u6A58\u7DE8\u7E54\u5730\u6BEF",icon:"\u{1F9F6}",price:0,desc:"\u92EA\u5728\u5E33\u7BF7\u4E2D\u592E\u7684\u6EAB\u6696\u5730\u6BEF\u3002"},{id:"furn_lantern",name:"\u9B54\u6676\u71DF\u71C8\u67B6",icon:"\u{1F3EE}",price:60,desc:"\u6563\u767C\u9752\u91D1\u5FAE\u5149\u7684\u9B54\u6676\u7ACB\u71C8\u3002"},{id:"furn_table",name:"\u539F\u6728\u5C0F\u8336\u51E0",icon:"\u{1FA91}",price:80,desc:"\u64FA\u653E\u8336\u676F\u8207\u7B46\u8A18\u7684\u5BE6\u6728\u5C0F\u684C\u3002"},{id:"furn_plant",name:"\u7FE0\u7DA0\u76C6\u683D",icon:"\u{1FAB4}",price:50,desc:"\u70BA\u5E33\u7BF7\u589E\u6DFB\u751F\u6C23\u7684\u6D6E\u5CF6\u690D\u683D\u3002"},{id:"furn_trophy",name:"\u9EC3\u91D1\u9B54\u6676\u64FA\u98FE",icon:"\u{1F48E}",price:160,desc:"\u9583\u8000\u5962\u83EF\u5149\u8292\u7684\u5CF6\u5DBC\u7D00\u5FF5\u6C34\u6676\u3002"}],Lt={sweet_potato:{id:"sweet_potato",name:"\u5730\u74DC",seedName:"\u5730\u74DC\u82D7",icon:"\u{1F360}",seedPrice:0,growSec:600,sellPrice:12,feedBoost:.2,color:"#a84a7a",leafColor:"#579c68"},corn:{id:"corn",name:"\u7389\u7C73",seedName:"\u7389\u7C73\u7A2E\u5B50",icon:"\u{1F33D}",seedPrice:10,growSec:1500,sellPrice:24,feedBoost:.35,color:"#fbbf24",leafColor:"#579c68"},tomato:{id:"tomato",name:"\u756A\u8304",seedName:"\u756A\u8304\u7A2E\u5B50",icon:"\u{1F345}",seedPrice:20,growSec:3600,sellPrice:45,feedBoost:.5,color:"#ef4444",leafColor:"#3d7c54"},strawberry:{id:"strawberry",name:"\u6D77\u5CF6\u8349\u8393",seedName:"\u8349\u8393\u7A2E\u5B50",icon:"\u{1F353}",seedPrice:35,growSec:7200,sellPrice:75,feedBoost:.65,color:"#f43f5e",leafColor:"#4da365"},pumpkin:{id:"pumpkin",name:"\u9EC3\u91D1\u5357\u74DC",seedName:"\u5357\u74DC\u7A2E\u5B50",icon:"\u{1F383}",seedPrice:60,growSec:14400,sellPrice:130,feedBoost:.8,color:"#f97316",leafColor:"#3d7c54"}},vt={chicken:{id:"chicken",name:"\u5C0F\u96DE",eggName:"\u5C0F\u96DE\u86CB",icon:"\u{1F423}",animalIcon:"\u{1F414}",eggPrice:25,hatchSec:900,growSec:2700,meatId:"meat_chicken",meatName:"\u751F\u96DE\u8089",meatIcon:"\u{1F357}",meatSellPrice:60,bodyColor:"#fff8e7",accentColor:"#e65239",scale:.72,favCrop:"corn",byproduct:{id:"prod_egg_chicken",name:"\u65B0\u9BAE\u96DE\u86CB",icon:"\u{1F95A}",sellPrice:22,intervalSec:720}},duck:{id:"duck",name:"\u5C0F\u9D28",eggName:"\u5C0F\u9D28\u86CB",icon:"\u{1F95A}",animalIcon:"\u{1F986}",eggPrice:45,hatchSec:1800,growSec:5400,meatId:"meat_duck",meatName:"\u751F\u9D28\u8089",meatIcon:"\u{1F356}",meatSellPrice:105,bodyColor:"#f7e07e",accentColor:"#eb8a2f",scale:.8,favCrop:"tomato",byproduct:{id:"prod_egg_duck",name:"\u65B0\u9BAE\u9D28\u86CB",icon:"\u{1F95A}\u2728",sellPrice:38,intervalSec:1080}},pig:{id:"pig",name:"\u5C0F\u8C6C",eggName:"\u5C0F\u8C6C\u86CB",icon:"\u{1FA77}",animalIcon:"\u{1F437}",eggPrice:75,hatchSec:2700,growSec:9e3,meatId:"meat_pig",meatName:"\u751F\u8C6C\u8089",meatIcon:"\u{1F953}",meatSellPrice:175,bodyColor:"#f7b2be",accentColor:"#de7c90",scale:.96,favCrop:"sweet_potato",byproduct:null},sheep:{id:"sheep",name:"\u5C0F\u7DBF\u7F8A",eggName:"\u7DBF\u7F8A\u86CB",icon:"\u{1F411}",animalIcon:"\u{1F411}",eggPrice:90,hatchSec:3e3,growSec:10800,meatId:"meat_sheep",meatName:"\u9BAE\u5AE9\u7F8A\u8089",meatIcon:"\u{1F356}",meatSellPrice:210,bodyColor:"#f8fafc",accentColor:"#cbd5e1",scale:.94,favCrop:"strawberry",byproduct:{id:"prod_wool",name:"\u84EC\u9B06\u7F8A\u6BDB",icon:"\u{1F9F6}",sellPrice:95,intervalSec:1680}},cow:{id:"cow",name:"\u5C0F\u725B",eggName:"\u5C0F\u725B\u86CB",icon:"\u{1F90D}",animalIcon:"\u{1F42E}",eggPrice:120,hatchSec:3600,growSec:14400,meatId:"meat_cow",meatName:"\u9802\u7D1A\u725B\u8089",meatIcon:"\u{1F969}",meatSellPrice:280,bodyColor:"#f5f5f5",accentColor:"#333333",scale:1.12,favCrop:"pumpkin",byproduct:{id:"prod_milk",name:"\u9999\u9187\u9BAE\u5976",icon:"\u{1F95B}",sellPrice:65,intervalSec:1440}}},kn=[{id:"dish_roasted_sweet_potato",name:"\u70AD\u70E4\u5730\u74DC",icon:"\u{1F360}\u{1F525}",station:"campfire",ingredients:{crop_sweet_potato:1},sellPrice:20,desc:"\u71DF\u706B\u6162\u70E4\u51FA\u7684\u871C\u9999\u5730\u74DC\uFF0C\u7834\u7522\u7FFB\u8EAB\u795E\u7269\u3002"},{id:"dish_butter_corn",name:"\u5976\u6CB9\u70E4\u7389\u7C73",icon:"\u{1F33D}\u{1F525}",station:"campfire",ingredients:{crop_corn:1},sellPrice:40,desc:"\u7126\u9999\u751C\u8106\u7684\u71DF\u706B\u70E4\u7389\u7C73\u3002"},{id:"dish_grilled_chicken",name:"\u70AD\u70E4\u96DE\u817F\u6392",icon:"\u{1F357}\u{1F525}",station:"campfire",ingredients:{meat_chicken:1},sellPrice:95,desc:"\u5916\u76AE\u9165\u8106\u3001\u8089\u6C41\u98FD\u6EFF\u7684\u76F4\u706B\u70E4\u96DE\u817F\u3002"},{id:"dish_omelet",name:"\u6D77\u5CF6\u5AE9\u714E\u86CB\u6372",icon:"\u{1F373}\u{1F345}",station:"campfire",ingredients:{prod_egg_chicken:1,crop_tomato:1},sellPrice:85,desc:"\u65B0\u9BAE\u96DE\u86CB\u642D\u914D\u591A\u6C41\u756A\u8304\u714E\u51FA\u7684\u91D1\u9EC3\u86CB\u6372\u3002"},{id:"dish_tomato_soup",name:"\u7FA9\u5F0F\u756A\u8304\u6FC3\u6E6F",icon:"\u{1F345}\u{1F372}",station:"kitchen",ingredients:{crop_tomato:1},sellPrice:75,desc:"\u9178\u751C\u6FC3\u90C1\u7684\u9444\u9435\u934B\u71C9\u6E6F\u3002"},{id:"dish_salted_duck_egg",name:"\u9EC3\u91D1\u9E79\u9D28\u86CB",icon:"\u{1F95A}\u{1F525}",station:"kitchen",ingredients:{prod_egg_duck:1},sellPrice:65,desc:"\u6CB9\u9999\u8D77\u6C99\u7684\u79D8\u88FD\u6D77\u5CF6\u9E79\u9D28\u86CB\u3002"},{id:"dish_strawberry_jam",name:"\u6D77\u5CF6\u8349\u8393\u679C\u91AC",icon:"\u{1F353}\u{1FAD9}",station:"kitchen",ingredients:{crop_strawberry:1},sellPrice:125,desc:"\u624B\u5DE5\u6162\u71AC\u7684\u9999\u751C\u679C\u91AC\uFF0C\u78BC\u982D\u5546\u5E97\u71B1\u92B7\u4E2D\u3002"},{id:"dish_strawberry_milk",name:"\u6D77\u5CF6\u8349\u8393\u725B\u5976",icon:"\u{1F353}\u{1F95B}",station:"kitchen",ingredients:{prod_milk:1,crop_strawberry:1},sellPrice:185,desc:"\u9999\u9187\u9BAE\u5976\u8ABF\u548C\u9BAE\u751C\u8349\u8393\uFF0C\u71DF\u5730\u4EBA\u6C23\u98F2\u54C1\u3002"},{id:"dish_pumpkin_soup",name:"\u9EC3\u91D1\u5357\u74DC\u6FC3\u6E6F",icon:"\u{1F383}\u{1F372}",station:"kitchen",ingredients:{crop_pumpkin:1},sellPrice:220,desc:"\u7DBF\u5BC6\u9999\u6FC3\u7684\u9AD8\u7D1A\u91D1\u9EC3\u6E6F\u54C1\u3002"},{id:"dish_creamy_pumpkin_soup",name:"\u5976\u6CB9\u6FC3\u90C1\u5357\u74DC\u6E6F",icon:"\u{1F95B}\u{1F383}",station:"kitchen",ingredients:{prod_milk:1,crop_pumpkin:1},sellPrice:280,desc:"\u52A0\u5165\u9BAE\u5976\u71AC\u716E\u7684\u6975\u81F4\u6FC3\u90C1\u5357\u74DC\u6E6F\u3002"},{id:"dish_roast_duck",name:"\u8106\u76AE\u70E4\u9D28",icon:"\u{1F986}\u{1F525}",station:"kitchen",ingredients:{meat_duck:1},sellPrice:165,desc:"\u6CB9\u4EAE\u9165\u8106\u7684\u79D8\u88FD\u6D77\u5CF6\u70E4\u9D28\u3002"},{id:"dish_smoked_bacon",name:"\u7159\u71FB\u57F9\u6839\u6392",icon:"\u{1F953}\u2728",station:"kitchen",ingredients:{meat_pig:1},sellPrice:280,desc:"\u679C\u6728\u7159\u71FB\u539A\u5207\u8C5A\u8089\uFF0C\u9999\u6C23\u56DB\u6EA2\u3002"},{id:"dish_roast_lamb",name:"\u8FF7\u8FED\u9999\u70E4\u7F8A\u6392",icon:"\u{1F356}\u{1F33F}",station:"kitchen",ingredients:{meat_sheep:1},sellPrice:340,desc:"\u5916\u7126\u88E1\u5AE9\u7684\u6D77\u5CF6\u9999\u8349\u70E4\u7F8A\u6392\u3002"},{id:"dish_charcoal_steak",name:"\u539A\u5207\u70AD\u70E4\u725B\u6392",icon:"\u{1F969}\u{1F525}",station:"kitchen",ingredients:{meat_cow:1},sellPrice:450,desc:"\u4E94\u661F\u7D1A\u4E3B\u5EDA\u706B\u5019\u714E\u70E4\u7684\u9802\u7D1A\u725B\u6392\u3002"},{id:"dish_chicken_corn_soup",name:"\u9109\u6751\u96DE\u8089\u6FC3\u6E6F",icon:"\u{1F372}\u{1F357}",station:"kitchen",ingredients:{crop_corn:1,meat_chicken:1},sellPrice:150,desc:"\u7389\u7C73\u8207\u96DE\u8089\u4EA4\u7E54\u7684\u6696\u80C3\u62DB\u724C\u6E6F\u3002"},{id:"dish_pumpkin_pork",name:"\u9EC3\u91D1\u5357\u74DC\u7099\u71D2\u8C5A\u6392",icon:"\u{1F383}\u{1F953}",station:"kitchen",ingredients:{crop_pumpkin:1,meat_pig:1},sellPrice:560,desc:"\u5357\u74DC\u6CE5\u642D\u914D\u7126\u9999\u8C5A\u6392\uFF0C\u9AD8\u50F9\u5BB4\u5BA2\u4F73\u991A\u3002"},{id:"dish_beef_tomato_stew",name:"\u7D05\u9152\u756A\u8304\u71C9\u725B\u8089",icon:"\u{1F345}\u{1F969}",station:"kitchen",ingredients:{crop_tomato:1,meat_cow:1},sellPrice:580,desc:"\u71DF\u5730\u6700\u9AD8\u968E\u6599\u7406\uFF01\u5165\u53E3\u5373\u5316\u7684\u6975\u54C1\u71C9\u8089\u3002"}],Ke={};Object.values(Lt).forEach(s=>{Ke[`seed_${s.id}`]={id:`seed_${s.id}`,name:s.seedName,icon:`${s.icon}\u{1F331}`,category:"seed",cropId:s.id,buyPrice:s.seedPrice,sellPrice:0},Ke[`crop_${s.id}`]={id:`crop_${s.id}`,name:s.name,icon:s.icon,category:"crop",cropId:s.id,sellPrice:s.sellPrice,feedBoost:s.feedBoost}});Object.values(vt).forEach(s=>{Ke[`egg_${s.id}`]={id:`egg_${s.id}`,name:s.eggName,icon:s.icon,category:"egg",animalId:s.id,buyPrice:s.eggPrice,sellPrice:Math.floor(s.eggPrice*.5)},Ke[s.meatId]={id:s.meatId,name:s.meatName,icon:s.meatIcon,category:"meat",animalId:s.id,sellPrice:s.meatSellPrice},s.byproduct&&(Ke[s.byproduct.id]={id:s.byproduct.id,name:s.byproduct.name,icon:s.byproduct.icon,category:"byproduct",animalId:s.id,sellPrice:s.byproduct.sellPrice})});kn.forEach(s=>{Ke[s.id]={id:s.id,name:s.name,icon:s.icon,category:"dish",sellPrice:s.sellPrice}});var qi=[{id:"kitchen",name:"\u89E3\u9396\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",price:450,desc:"\u5728\u71DF\u706B\u65C1\u67B6\u8A2D\u6599\u7406\u53F0\uFF0C\u89E3\u9396\u9AD8\u50F9\u6E6F\u54C1\u3001\u70E4\u9D28\u3001\u725B\u6392\u8207\u8907\u5408\u8C6A\u83EF\u6599\u7406\uFF01"},{id:"farm_9",name:"\u64F4\u5145\u8FB2\u5730\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:500,desc:"\u958B\u58BE\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u4E00\u6B21\u7A2E\u690D 9 \u683C\u4F5C\u7269\u3002"},{id:"farm_12",name:"\u64F4\u5145\u8FB2\u5730\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:1200,requires:"farm_9",desc:"\u89E3\u9396\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\uFF0C\u6253\u9020\u9AD8\u6548\u8FB2\u5834\u3002"},{id:"farm_greenhouse",name:"\u6649\u7D1A\u6EAB\u5BA4\u8FB2\u7530\uFF08\u7B2C\u4E00\u8FB2\u7530\u52A0\u901F 35%\uFF09",icon:"\u{1F33F}",price:2800,requires:"farm_12",desc:"\u70BA\u7B2C\u4E00\u8FB2\u7530\u642D\u8A2D\u6046\u6EAB\u73BB\u7483\u6EAB\u5BA4\uFF0C\u7B2C\u4E00\u8FB2\u7530\u4F5C\u7269\u6210\u9577\u52A0\u901F 35%\uFF08\u53EF\u8207\u6F86\u6C34\u758A\u52A0\uFF09\uFF01"},{id:"farm2_unlock",name:"\u958B\u95E2\u7B2C\u4E8C\u8FB2\u7530\uFF08\u89E3\u9396 6 \u683C\uFF09",icon:"\u{1F33E}\u2728",price:1500,desc:"\u5728\u7A7A\u5CF6\u5317\u5074\u7368\u7ACB\u958B\u95E2\u7B2C\u4E8C\u5EA7\u8FB2\u7530\uFF0C\u984D\u5916\u7372\u5F97 6 \u683C\u53EF\u8015\u4F5C\u571F\u5730\uFF08\u8207\u7B2C\u4E00\u8FB2\u7530\u4E92\u4E0D\u5F71\u97FF\uFF09\uFF01"},{id:"farm2_9",name:"\u64F4\u5145\u7B2C\u4E8C\u8FB2\u7530\uFF086 \u2192 9 \u683C\uFF09",icon:"\u{1F33E}",price:2200,requires:"farm2_unlock",desc:"\u958B\u58BE\u7B2C\u4E8C\u8FB2\u7530\u66F4\u591A\u80A5\u6C83\u571F\u5730\uFF0C\u64F4\u5145\u81F3 9 \u683C\u4F5C\u7269\u3002"},{id:"farm2_12",name:"\u64F4\u5145\u7B2C\u4E8C\u8FB2\u7530\uFF089 \u2192 12 \u683C\uFF09",icon:"\u{1F33B}",price:3200,requires:"farm2_9",desc:"\u89E3\u9396\u7B2C\u4E8C\u8FB2\u7530\u5168\u90E8 12 \u683C\u9EC3\u91D1\u8FB2\u5730\u3002"},{id:"farm2_greenhouse",name:"\u6649\u7D1A\u7B2C\u4E8C\u6EAB\u5BA4\u8FB2\u7530\uFF08\u7B2C\u4E8C\u8FB2\u7530\u52A0\u901F 35%\uFF09",icon:"\u{1F33F}\u2728",price:4500,requires:"farm2_12",desc:"\u70BA\u7B2C\u4E8C\u8FB2\u7530\u642D\u8A2D\u6046\u6EAB\u73BB\u7483\u6EAB\u5BA4\uFF0C\u7B2C\u4E8C\u8FB2\u7530\u4F5C\u7269\u6210\u9577\u52A0\u901F 35%\uFF08\u53EF\u8207\u6F86\u6C34\u758A\u52A0\uFF09\uFF01"},{id:"pen_6",name:"\u64F4\u5145\u52D5\u7269\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:750,desc:"\u64F4\u5927\u7B2C\u4E00\u7267\u5834\u570D\u6B04\u8207\u8A2D\u65BD\uFF0C\u540C\u6642\u5B75\u5316\u8207\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"pen_9",name:"\u6649\u7D1A\u5927\u578B\u7267\u5834\uFF086 \u2192 9 \u96BB\uFF09",icon:"\u{1F33E}\u{1F3E1}",price:1800,requires:"pen_6",desc:"\u5927\u5E45\u64F4\u5EFA\u7B2C\u4E00\u7267\u5834\u8349\u5730\u8207\u570D\u6B04\u7A7A\u9593\uFF0C\u6700\u591A\u540C\u6642\u98FC\u990A 9 \u96BB\u52D5\u7269\uFF01"},{id:"pen_nursery",name:"\u6649\u7D1A\u6046\u6EAB\u751F\u614B\u7267\u5834\uFF08\u7B2C\u4E00\u7267\u5834\u52A0\u901F 35%\uFF09",icon:"\u{1F31F}",price:3500,requires:"pen_9",desc:"\u70BA\u7B2C\u4E00\u7267\u5834\u642D\u8A2D\u6046\u6EAB\u80B2\u5E7C\u68DA\uFF0C\u7B2C\u4E00\u7267\u5834\u52D5\u7269\u5B75\u5316\u8207\u6210\u9577\u901F\u5EA6\u63D0\u5347 35%\uFF01"},{id:"pen2_unlock",name:"\u64F4\u5EFA\u7B2C\u4E8C\u7267\u5834\uFF08\u89E3\u9396 3 \u96BB\uFF09",icon:"\u{1F3E1}\u2728",price:2e3,desc:"\u5728\u7A7A\u5CF6\u5357\u5074\u8349\u5730\u7368\u7ACB\u64F4\u5EFA\u7B2C\u4E8C\u5EA7\u7267\u5834\uFF0C\u984D\u5916\u7372\u5F97 3 \u96BB\u52D5\u7269\u98FC\u990A\u7A7A\u9593\uFF08\u8207\u7B2C\u4E00\u7267\u5834\u4E92\u4E0D\u5F71\u97FF\uFF09\uFF01"},{id:"pen2_6",name:"\u64F4\u5145\u7B2C\u4E8C\u7267\u5834\u570D\u6B04\uFF083 \u2192 6 \u96BB\uFF09",icon:"\u{1F3E1}",price:2800,requires:"pen2_unlock",desc:"\u64F4\u5927\u7B2C\u4E8C\u7267\u5834\u570D\u6B04\u8207\u8A2D\u65BD\uFF0C\u7B2C\u4E8C\u7267\u5834\u53EF\u98FC\u990A\u6700\u591A 6 \u96BB\u52D5\u7269\u3002"},{id:"pen2_9",name:"\u6649\u7D1A\u7B2C\u4E8C\u5927\u578B\u7267\u5834\uFF086 \u2192 9 \u96BB\uFF09",icon:"\u{1F33E}\u{1F3E1}",price:4e3,requires:"pen2_6",desc:"\u64F4\u5EFA\u7B2C\u4E8C\u7267\u5834\u8349\u5730\u7A7A\u9593\uFF0C\u7B2C\u4E8C\u7267\u5834\u6700\u591A\u540C\u6642\u98FC\u990A 9 \u96BB\u52D5\u7269\uFF01"},{id:"pen2_nursery",name:"\u6649\u7D1A\u7B2C\u4E8C\u6046\u6EAB\u7267\u5834\uFF08\u7B2C\u4E8C\u7267\u5834\u52A0\u901F 35%\uFF09",icon:"\u{1F31F}\u2728",price:5500,requires:"pen2_9",desc:"\u70BA\u7B2C\u4E8C\u7267\u5834\u642D\u8A2D\u6046\u6EAB\u80B2\u5E7C\u8A2D\u65BD\uFF0C\u7B2C\u4E8C\u7267\u5834\u52D5\u7269\u5B75\u5316\u8207\u6210\u9577\u901F\u5EA6\u63D0\u5347 35%\uFF01"},{id:"chest_40",name:"\u5347\u7D1A\u5E33\u7BF7\u5132\u7269\u7BB1\uFF0820 \u2192 40 \u683C\uFF09",icon:"\u{1F4E6}",price:350,desc:"\u64F4\u5145\u5E33\u7BF7\u5167\u7684\u5132\u7269\u7BB1\u5BB9\u91CF\uFF0C\u56E4\u7A4D\u66F4\u591A\u73CD\u8CB4\u98DF\u6750\u8207\u6599\u7406\u3002"},{id:"chest_60",name:"\u64F4\u5EFA\u5927\u578B\u5132\u7269\u7BB1\uFF0840 \u2192 60 \u683C\uFF09",icon:"\u{1F4E6}",price:800,requires:"chest_40",desc:"\u52A0\u88DD\u96D9\u5C64\u5BE6\u6728\u5132\u7269\u6AC3\uFF0C\u5BB9\u91CF\u63D0\u5347\u81F3 60 \u683C\u3002"},{id:"chest_80",name:"\u5347\u7D1A\u8C6A\u83EF\u5132\u7269\u5EAB\uFF0860 \u2192 80 \u683C\uFF09",icon:"\u{1F5C4}\uFE0F",price:1500,requires:"chest_60",desc:"\u6253\u9020\u5206\u985E\u4FDD\u9BAE\u5132\u7269\u5EAB\uFF0C\u8F15\u9B06\u5B58\u653E 80 \u4EF6\u7269\u8CC7\u3002"},{id:"chest_100",name:"\u6649\u7D1A\u7D42\u6975\u9B54\u6676\u5009\u5EAB\uFF0880 \u2192 100 \u683C\uFF09",icon:"\u{1F48E}\u{1F4E6}",price:2500,requires:"chest_80",desc:"\u6CE8\u5165\u9B54\u6676\u4FDD\u9BAE\u6280\u8853\u7684\u9802\u7D1A\u5009\u5EAB\uFF0C\u6700\u5927\u5BB9\u91CF\u64F4\u5145\u81F3 100 \u683C\uFF01"},{id:"tent_lv2",name:"\u5347\u7D1A\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7\uFF08Lv.1 \u2192 Lv.2\uFF09",icon:"\u26FA",price:2500,requires:["farm_9","pen_6"],desc:"\u689D\u4EF6\uFF1A\u7B2C\u4E00\u8FB2\u7530 9 \u683C + \u7B2C\u4E00\u7267\u5834 6 \u96BB\u3002\u5347\u7D1A\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +30 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +5%\u3011\uFF01"},{id:"tent_lv3",name:"\u6539\u5EFA\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B\uFF08Lv.2 \u2192 Lv.3\uFF09",icon:"\u{1FAB5}",price:6500,requires:["tent_lv2","farm2_unlock","pen2_unlock"],desc:"\u689D\u4EF6\uFF1ALv.2 \u5927\u5E33\u7BF7 + \u7B2C\u4E8C\u8FB2\u7530 + \u7B2C\u4E8C\u7267\u5834\u3002\u6539\u5EFA\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +80 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +12%\u3011\uFF01"},{id:"tent_lv4",name:"\u6649\u7D1A\u77F3\u780C\u838A\u5712\u5B85\u90B8\uFF08Lv.3 \u2192 Lv.4\uFF09",icon:"\u{1F3F0}",price:15e3,requires:["tent_lv3","farm_greenhouse","pen_nursery"],desc:"\u689D\u4EF6\uFF1ALv.3 \u5C0F\u5C4B + \u7B2C\u4E00\u6EAB\u5BA4 + \u7B2C\u4E00\u6046\u6EAB\u7267\u5834\u3002\u6649\u7D1A\u5F8C\u4EAB\u3010\u6BCF\u5C0F\u6642\u56FA\u5B9A\u6536\u76CA +200 \u5E63\u3011\u8207\u3010\u5168\u7522\u7269\u552E\u50F9 +25%\u3011\uFF01"}],jl=[{id:"tent_group",name:"\u5E33\u7BF7\u8207\u5C0F\u5C4B\u5347\u7D1A",icon:"\u26FA",steps:["tent_lv2","tent_lv3","tent_lv4"]},{id:"kitchen_group",name:"\u6599\u7406\u53F0\u8207\u9444\u9435\u934B",icon:"\u{1F372}",steps:["kitchen"]},{id:"farm_group",name:"\u7B2C\u4E00\u8FB2\u7530\u64F4\u5145\u8207\u6EAB\u5BA4",icon:"\u{1F33E}",steps:["farm_9","farm_12","farm_greenhouse"]},{id:"farm2_group",name:"\u7B2C\u4E8C\u8FB2\u7530\u958B\u767C\u8207\u6EAB\u5BA4",icon:"\u{1F33E}\u2728",steps:["farm2_unlock","farm2_9","farm2_12","farm2_greenhouse"]},{id:"pen_group",name:"\u7B2C\u4E00\u7267\u5834\u64F4\u5EFA\u8207\u6046\u6EAB",icon:"\u{1F3E1}",steps:["pen_6","pen_9","pen_nursery"]},{id:"pen2_group",name:"\u7B2C\u4E8C\u7267\u5834\u958B\u767C\u8207\u6046\u6EAB",icon:"\u{1F3E1}\u2728",steps:["pen2_unlock","pen2_6","pen2_9","pen2_nursery"]},{id:"chest_group",name:"\u5E33\u7BF7\u5132\u7269\u7BB1\u64F4\u5BB9",icon:"\u{1F4E6}",steps:["chest_40","chest_60","chest_80","chest_100"]}];function Zt(s){let e=Math.max(0,Math.ceil(s));if(e<=0)return"\u5DF2\u5B8C\u6210";let t=Math.floor(e/3600),i=Math.floor(e%3600/60),n=e%60;return t>0?`${t}\u6642${i>0?i+"\u5206":""}`:i>0?`${i}\u5206${n>0&&i<5?n+"\u79D2":""}`:`${n}\u79D2`}var vd="tower_camp_v3_";function ql(){return{version:3,ownedFurniture:["furn_bed","furn_rug"],placedFurniture:["furn_bed","furn_rug"],upgrades:[],plots:Array.from({length:24},(s,e)=>({index:e,cropId:null,plantedAt:0,watered:!1})),incubators:[],animals:[],bag:{seed_sweet_potato:3,egg_chicken:1},chest:{},stats:{totalEarned:0,harvestedCrops:0,cookedDishes:0,raisedAnimals:0},updatedAt:0}}function $l(s){let e=ql();if(!s||typeof s!="object")return e;let t=Array.from({length:24},(r,a)=>{let o=Array.isArray(s.plots)&&s.plots[a]?s.plots[a]:null;return{index:a,cropId:o&&Lt[o.cropId]?o.cropId:null,plantedAt:o&&Number(o.plantedAt)||0,watered:!!(o&&o.watered)}}),i=new Set([...e.ownedFurniture,...Array.isArray(s.ownedFurniture)?s.ownedFurniture:[]]),n=Array.isArray(s.placedFurniture)?[...new Set(s.placedFurniture)].filter(r=>dr.some(a=>a.id===r)):[...e.placedFurniture];return{version:3,ownedFurniture:[...i],placedFurniture:n,upgrades:Array.isArray(s.upgrades)?[...new Set(s.upgrades)]:[],plots:t,incubators:Array.isArray(s.incubators)?s.incubators.filter(r=>r&&vt[r.animalId]):[],animals:Array.isArray(s.animals)?s.animals.filter(r=>r&&vt[r.animalId]):[],bag:s.bag&&typeof s.bag=="object"?{...s.bag}:{...e.bag},chest:s.chest&&typeof s.chest=="object"?{...s.chest}:{},stats:{...e.stats,...s.stats||{}},lastTentClaimAt:Number(s.lastTentClaimAt)||0,tentLayout:s.tentLayout&&typeof s.tentLayout=="object"?s.tentLayout:null,campLayout:s.campLayout&&typeof s.campLayout=="object"?s.campLayout:null,updatedAt:Number(s.updatedAt)||0}}var ur=class{constructor(){this.isEmbedded=window.parent&&window.parent!==window,this.isAuthenticated=!1,this.playerId="",this.guestId="guest",this.nickname="\u6C42\u751F\u5192\u96AA\u8005",this.coins=100,this.logs=[],this.skyMode="day",this.camp=ql(),this.listeners=new Set,this.toastListeners=new Set,this._syncTimer=null,this._lastCampMutationAt=0,this._lastSyncReason="",this._sessionInitialized=!1,this._loadLocalFallback(),this._setupBridge()}_storageKey(){return`${vd}${this.playerId||this.guestId||"local"}`}_loadLocalFallback(){try{let e=localStorage.getItem(this._storageKey());if(e){let t=JSON.parse(e);t.camp&&(this.camp=$l(t.camp)),Number.isFinite(Number(t.coins))&&(this.coins=Math.max(0,Math.round(Number(t.coins)))),t.nickname&&(this.nickname=String(t.nickname))}}catch{}}_saveLocal(){try{localStorage.setItem(this._storageKey(),JSON.stringify({coins:this.coins,nickname:this.nickname,camp:this.camp,updatedAt:Date.now()}))}catch{}}_setupBridge(){try{window.parent&&window.parent.document&&window.parent.document.body.classList.contains("day-mode")&&(this.skyMode="day")}catch{}if(window.addEventListener("message",e=>{let t=e&&e.data;if(!(!t||typeof t!="object"))if(t.type==="TOWER_SESSION_SNAPSHOT"){let i=`${this.isAuthenticated?"auth":"guest"}:${this.playerId||this.guestId||"local"}`;this.isAuthenticated=!!t.isAuthenticated,this.playerId=t.playerId||"",this._hasAuthSnapshot=!!(t.isAuthenticated&&t.playerId),this.guestId=t.guestId||"guest";let n=`${this.isAuthenticated?"auth":"guest"}:${this.playerId||this.guestId||"local"}`,r=!this._sessionInitialized||i!==n;(t.skyMode==="day"||t.skyMode==="night")&&(this.skyMode=t.skyMode);let a=t.playerData||{};if(Number.isFinite(Number(a.coins))&&(this.coins=Math.max(0,Math.round(Number(a.coins)))),a.nickname&&(this.nickname=String(a.nickname)),typeof a.lastClaimDate=="string"&&(this.lastClaimDate=a.lastClaimDate),Array.isArray(a.logs)&&(this.logs=a.logs.slice(0,30)),!(!r&&(!!this._syncTimer||Date.now()-(this._lastCampMutationAt||0)<2500))&&(r&&this._loadLocalFallback(),a.camp)){let c=$l(a.camp),l=Number(this.camp&&this.camp.updatedAt)||0,h=Number(c.updatedAt)||0;l===0||h>=l?this.camp=c:this._hasAuthSnapshot&&this._flushSync()}this._sessionInitialized=!0,this._saveLocal(),this.emit()}else t.type==="TOWER_HUB_BADGES"&&(Number.isFinite(Number(t.unreadSocial))&&(this.unreadSocial=Math.max(0,Number(t.unreadSocial))),Number.isFinite(Number(t.onlineCount))&&(this.onlineCount=Math.max(0,Number(t.onlineCount))),this.emit())}),this.isEmbedded){let e=()=>{this._syncTimer&&this._flushSync()};window.addEventListener("pagehide",e),window.addEventListener("beforeunload",e),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&e()});try{window.parent.postMessage({type:"TOWER_REQUEST_SESSION"},"*")}catch{}}}openHubModal(e){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_OPEN_MODAL",modal:e},"*");return}catch{}window.location.href="../index.html"}claimDaily(){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CLAIM_DAILY"},"*");return}catch{}this.toast("\u8ACB\u5F9E\u4E3B\u9801\u958B\u555F\u4EE5\u9818\u53D6\u6BCF\u65E5\u7C3D\u5230\uFF01")}claimRelief(){if(this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CLAIM_RELIEF"},"*");return}catch{}this.toast("\u8ACB\u5F9E\u4E3B\u9801\u958B\u555F\u4EE5\u9818\u53D6\u7834\u7522\u6551\u6FDF\u91D1\uFF01")}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}onToast(e){return this.toastListeners.add(e),()=>this.toastListeners.delete(e)}toast(e){this.toastListeners.forEach(t=>t(e))}emit(){this.listeners.forEach(e=>e(this))}_flushSync(){if(this._syncTimer&&(clearTimeout(this._syncTimer),this._syncTimer=null),!!this.isEmbedded)try{window.parent.postMessage({type:"TOWER_CHILD_PROFILE_SYNC",coins:this.coins,nickname:this.nickname,logs:this.logs.slice(0,30),camp:this.camp,fromAuth:!!this._hasAuthSnapshot,expectedPlayerId:this.playerId||"",persistCloud:!!this._hasAuthSnapshot,reason:this._lastSyncReason||""},"*")}catch{}}persist(e=""){let t=Date.now();this._lastCampMutationAt=t,this._lastSyncReason=e,this.camp&&typeof this.camp=="object"&&(this.camp.updatedAt=Math.max(t,(Number(this.camp.updatedAt)||0)+1)),this._saveLocal(),this.emit(),this.isEmbedded&&(this._syncTimer&&clearTimeout(this._syncTimer),this._syncTimer=setTimeout(()=>this._flushSync(),120))}exitToLobby(){(this._hasAuthSnapshot||!this.isEmbedded)&&(this.persist("\u524D\u5F80\u7A7A\u5CF6\u5927\u5EF3\u7E3D\u89BD"),this._flushSync()),this.isEmbedded?window.parent.postMessage({type:"TOWER_EXIT_GAME",targetFloor:"OVERVIEW"},"*"):window.location.href="../index.html"}flyToFloor(e){(this._hasAuthSnapshot||!this.isEmbedded)&&(this.persist(`\u642D\u4E58\u98DB\u8247\u524D\u5F80 ${e}`),this._flushSync()),this.isEmbedded?window.parent.postMessage({type:"TOWER_SWITCH_FLOOR",targetFloor:e},"*"):window.location.href=`../index.html?floor=${encodeURIComponent(e)}`}addLog(e,t){let i={time:new Date().toLocaleTimeString("zh-TW",{hour12:!1,hour:"2-digit",minute:"2-digit"}),floor:"1F",delta:e,label:t};this.logs=[i,...this.logs||[]].slice(0,30)}mutateCoins(e,t=""){let i=Math.round(this.coins+e);return i<0?!1:(this.coins=i,e>0&&(this.camp.stats.totalEarned+=e),t&&this.addLog(e,t),this.persist(t),!0)}hasUpgrade(e){return this.camp.upgrades.includes(e)}hasSecondFarm(){return this.hasUpgrade("farm2_unlock")}hasSecondPen(){return this.hasUpgrade("pen2_unlock")}getFarm1UnlockedCount(){return this.hasUpgrade("farm_12")?12:this.hasUpgrade("farm_9")?9:6}getFarm2UnlockedCount(){return this.hasSecondFarm()?this.hasUpgrade("farm2_12")?12:this.hasUpgrade("farm2_9")?9:6:0}isPlotUnlocked(e){return e>=0&&e<12?e<this.getFarm1UnlockedCount():e>=12&&e<24?e-12<this.getFarm2UnlockedCount():!1}getUnlockedPlotCount(){return this.getFarm1UnlockedCount()+this.getFarm2UnlockedCount()}getPen1Capacity(){return this.hasUpgrade("pen_9")?9:this.hasUpgrade("pen_6")?6:3}getPen2Capacity(){return this.hasSecondPen()?this.hasUpgrade("pen2_9")?9:this.hasUpgrade("pen2_6")?6:3:0}getPenCapacity(){return this.getPen1Capacity()+this.getPen2Capacity()}getChestCapacity(){return this.hasUpgrade("chest_100")?100:this.hasUpgrade("chest_80")?80:this.hasUpgrade("chest_60")?60:this.hasUpgrade("chest_40")?40:20}getTentLevel(){return this.hasUpgrade("tent_lv4")?4:this.hasUpgrade("tent_lv3")?3:this.hasUpgrade("tent_lv2")?2:1}getTentBuffs(){let e=this.getTentLevel();return e===4?{level:4,name:"\u77F3\u780C\u838A\u5712\u5B85\u90B8",incomePerHour:200,maxHours:24,sellBonusPct:25}:e===3?{level:3,name:"\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B",incomePerHour:80,maxHours:12,sellBonusPct:12}:e===2?{level:2,name:"\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7",incomePerHour:30,maxHours:12,sellBonusPct:5}:{level:1,name:"\u5192\u96AA\u5E06\u5E03\u5E33\u7BF7",incomePerHour:0,maxHours:0,sellBonusPct:0}}getTentAccumulatedIncome(e=Date.now()){let t=this.getTentBuffs();if(t.incomePerHour<=0)return{coins:0,hours:0,maxCoins:0,...t};let i=Number(this.camp.lastTentClaimAt)||e,n=Math.min(t.maxHours,Math.max(0,(e-i)/36e5));return{coins:Math.floor(n*t.incomePerHour),hours:n,maxCoins:t.incomePerHour*t.maxHours,...t}}claimTentIncome(){let e=this.getTentAccumulatedIncome();return e.incomePerHour<=0?(this.toast("\u26FA \u5347\u7D1A\u81F3 Lv.2 \u5927\u5E33\u7BF7\u5373\u53EF\u958B\u555F\u56FA\u5B9A\u6536\u76CA\uFF01"),0):e.coins<=0?(this.toast(`\u23F3 \u76EE\u524D\u7D2F\u7A4D\u4E2D\uFF0C\u6BCF\u5C0F\u6642\u7522\u51FA +${e.incomePerHour} \u5E63\uFF01`),0):(this.camp.lastTentClaimAt=Date.now(),this.mutateCoins(e.coins,`\u5E33\u7BF7\u56FA\u5B9A\u6536\u76CA\uFF08Lv.${e.level}\uFF09`),this.toast(`\u{1F3E0} \u9818\u53D6\u71DF\u5730\u56FA\u5B9A\u6536\u76CA +${e.coins} \u5E63\uFF01`),e.coins)}getSellPriceWithBuff(e){let t=this.getTentBuffs().sellBonusPct;return Math.round(e*(1+t/100))}saveTentLayout(e){this.camp.tentLayout=e,this.persist("\u8ABF\u6574\u5E33\u7BF7\u5167\u88DD")}getTotalChestCount(){return Object.values(this.camp.chest).reduce((e,t)=>e+(Number(t)||0),0)}getTotalItemCount(e){return(this.camp.bag[e]||0)+(this.camp.chest[e]||0)}consumeItem(e,t=1){if(t<=0||this.getTotalItemCount(e)<t)return!1;let i=this.camp.bag[e]||0,n=Math.min(i,t),r=t-n;return n>0&&this.addItem("bag",e,-n),r>0&&this.addItem("chest",e,-r),!0}addItem(e,t,i=1){let n=e==="chest"?this.camp.chest:this.camp.bag;n[t]=(n[t]||0)+i,n[t]<=0&&delete n[t]}saveAvatar(e,t=!0){this.camp.avatar={...this.camp.avatar,...e},t&&(this.camp.created=!0),this.persist("\u66F4\u65B0\u89D2\u8272\u5916\u89C0"),this.toast("\u2728 \u89D2\u8272\u9020\u578B\u5DF2\u5132\u5B58\uFF01")}buyOrEquipOutfit(e,t){let n=(OUTFIT_SLOTS[e]||[]).find(a=>a.id===t);if(!n)return!1;let r=this.camp.ownedOutfits.includes(t);if(!r){if(this.coins<n.price)return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${n.price} \u5E63`),!1;this.mutateCoins(-n.price,`\u8CFC\u8CB7\u670D\u88DD\uFF1A${n.name}`),this.camp.ownedOutfits.push(t)}return this.camp.avatar[e]=t,this.persist("\u66F4\u63DB\u670D\u88DD"),this.toast(r?`\u{1F455} \u5DF2\u63DB\u4E0A\u300C${n.name}\u300D`:`\u{1F6CD}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u7A7F\u4E0A\u300C${n.name}\u300D\uFF01`),!0}buyOrToggleFurniture(e){let t=dr.find(r=>r.id===e);if(!t)return!1;if(!this.camp.ownedFurniture.includes(e))return this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.mutateCoins(-t.price,`\u8CFC\u8CB7\u5E33\u7BF7\u5BB6\u5177\uFF1A${t.name}`),this.camp.ownedFurniture.push(e),this.camp.placedFurniture.includes(e)||this.camp.placedFurniture.push(e),this.persist(`\u8CFC\u8CB7\u4E26\u64FA\u653E ${t.name}`),this.toast(`\u{1F6CB}\uFE0F \u5DF2\u8CFC\u8CB7\u4E26\u64FA\u51FA\u300C${t.name}\u300D\uFF01`),!0);let n=this.camp.placedFurniture.indexOf(e);return n>=0?(this.camp.placedFurniture.splice(n,1),this.toast(`\u{1F4E6} \u5DF2\u6536\u8D77\u300C${t.name}\u300D`)):(this.camp.placedFurniture.push(e),this.toast(`\u2728 \u5DF2\u64FA\u51FA\u300C${t.name}\u300D`)),this.persist("\u8ABF\u6574\u5E33\u7BF7\u5E03\u7F6E"),!0}hasGreenhouse(){return this.hasUpgrade("farm_greenhouse")}hasGreenhouse2(){return this.hasUpgrade("farm2_greenhouse")}hasNursery(){return this.hasUpgrade("pen_nursery")}hasNursery2(){return this.hasUpgrade("pen2_nursery")}getPlotProgress(e,t=Date.now()){if(!e||!e.cropId)return{state:"empty",pct:0,remSec:0};let i=Lt[e.cropId],n=e.index>=12?this.hasGreenhouse2():this.hasGreenhouse(),r=1;n&&(r*=.65),e.watered&&(r*=.8);let a=i.growSec*r,o=Math.max(0,(t-e.plantedAt)/1e3),c=Math.min(1,o/a);return{state:c>=1?"ready":"growing",pct:c,remSec:Math.max(0,a-o)}}plantPlot(e,t){if(!this.isPlotUnlocked(e))return!1;let i=this.camp.plots[e],n=Lt[t];if(!i||!n||i.cropId)return!1;let r=`seed_${t}`;if(this.getTotalItemCount(r)>0)this.consumeItem(r,1);else if(n.seedPrice!==0)if(this.coins>=n.seedPrice)this.mutateCoins(-n.seedPrice,`\u8CFC\u8CB7\u4E26\u7A2E\u690D ${n.seedName}`);else return this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF08\u9700 ${n.seedPrice} \u5E63\uFF09\uFF0C\u53EF\u5148\u7A2E\u514D\u8CBB\u7684\u{1F360}\u5730\u74DC\u56DE\u8840\uFF01`),!1;return i.cropId=t,i.plantedAt=Date.now(),i.watered=!1,this.persist(`\u7A2E\u690D ${n.name}`),this.toast(`\u{1F331} \u5DF2\u7A2E\u4E0B ${n.icon} ${n.name}\uFF01`),!0}waterPlot(e){let t=this.camp.plots[e];return!t||!t.cropId||t.watered?!1:(t.watered=!0,this.persist("\u8FB2\u5730\u6F86\u6C34"),this.toast("\u{1F4A7} \u6F86\u6C34\u5B8C\u6210\uFF01\u6210\u9577\u901F\u5EA6\u52A0\u5FEB 20%"),!0)}harvestPlot(e){let t=this.camp.plots[e];if(!t||!t.cropId||this.getPlotProgress(t).state!=="ready")return!1;let i=Lt[t.cropId];return this.addItem("bag",`crop_${i.id}`,1),t.cropId=null,t.plantedAt=0,t.watered=!1,this.camp.stats.harvestedCrops+=1,this.persist(`\u6536\u6210 ${i.name}`),this.toast(`\u{1F389} \u6536\u6210 ${i.icon} ${i.name} x1\uFF01`),!0}harvestAllReady(){let e=0,t=Date.now();for(let i=0;i<24;i++){if(!this.isPlotUnlocked(i))continue;let n=this.camp.plots[i];n.cropId&&this.getPlotProgress(n,t).state==="ready"&&(this.addItem("bag",`crop_${Lt[n.cropId].id}`,1),n.cropId=null,n.plantedAt=0,n.watered=!1,this.camp.stats.harvestedCrops+=1,e++)}return e>0?(this.persist("\u4E00\u9375\u6536\u6210\u8FB2\u4F5C\u7269"),this.toast(`\u{1F33E} \u4E00\u9375\u6536\u6210\u4E86 ${e} \u683C\u6210\u719F\u4F5C\u7269\uFF01`)):this.toast("\u{1F331} \u76EE\u524D\u9084\u6C92\u6709\u6210\u719F\u7684\u4F5C\u7269\u5594\uFF01"),e}canCook(e){return e.station==="kitchen"&&!this.hasUpgrade("kitchen")?!1:Object.entries(e.ingredients).every(([t,i])=>this.getTotalItemCount(t)>=i)}cookRecipe(e,t=!1){let i=kn.find(n=>n.id===e);if(!i)return!1;if(i.station==="kitchen"&&!this.hasUpgrade("kitchen")){let n=qi.find(r=>r.id==="kitchen")?.price??450;return this.toast(`\u{1F512} \u9700\u8981\u5148\u5728\u78BC\u982D\u5546\u5E97\u89E3\u9396\u300C\u6599\u7406\u53F0\u300D\uFF08${n} \u5E63\uFF09\uFF01`),!1}if(!this.canCook(i))return this.toast("\u{1F9FA} \u98DF\u6750\u4E0D\u8DB3\uFF0C\u5FEB\u53BB\u8FB2\u5730\u6216\u7267\u5834\u63A1\u6536\u5427\uFF01"),!1;if(Object.entries(i.ingredients).forEach(([n,r])=>this.consumeItem(n,r)),this.addItem("bag",i.id,1),this.camp.stats.cookedDishes+=1,t){let n=Math.max(5,Math.round(i.sellPrice*.25));this.mutateCoins(n,`\u5B8C\u7F8E\u706B\u5019\u52A0\u6210\uFF1A${i.name}`),this.toast(`\u2728 \u5B8C\u7F8E\u706B\u5019\uFF01\u505A\u51FA ${i.icon} ${i.name}\uFF0C\u984D\u5916\u7372\u5F97 +${n} \u5E63\u5C0F\u8CBB\uFF01`)}else this.persist(`\u6599\u7406 ${i.name}`),this.toast(`\u{1F373} \u6599\u7406\u5B8C\u6210\uFF1A${i.icon} ${i.name} x1\uFF01`);return!0}getCurrentAnimalSlotsUsed(){return this.camp.incubators.length+this.camp.animals.length}getPenSlotsUsed(e=1){let t=i=>(i.pen===2?2:1)===e;return this.camp.incubators.filter(t).length+this.camp.animals.filter(t).length}startIncubate(e,t=null){let i=vt[e];if(!i)return!1;let n=t===2?2:t===1?1:null;if(n||(this.getPenSlotsUsed(1)<this.getPen1Capacity()?n=1:this.hasSecondPen()&&this.getPenSlotsUsed(2)<this.getPen2Capacity()?n=2:n=1),n===2&&!this.hasSecondPen())return!1;let r=n===2?this.getPen2Capacity():this.getPen1Capacity();if(this.getPenSlotsUsed(n)>=r)return this.toast(`\u{1F3E1} \u7B2C${n===2?"\u4E8C":"\u4E00"}\u7267\u5834\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${r} \u96BB\uFF09\uFF0C\u8ACB\u5148\u6536\u6210\u6216\u64F4\u5145\u570D\u6B04\uFF01`),!1;let a=`egg_${e}`;return this.getTotalItemCount(a)<=0?!1:(this.consumeItem(a,1),this.camp.incubators.push({uid:`egg_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:e,pen:n,startAt:Date.now()}),this.persist(`\u653E\u5165\u5B75\u5316\uFF1A${i.eggName}`),this.toast(`\u{1FABA} \u5DF2\u5C07 ${i.eggName} \u653E\u9032\u7B2C${n===2?"\u4E8C":"\u4E00"}\u7267\u5834\u5B75\u86CB\u5DE2\uFF01`),!0)}getEggProgress(e,t=Date.now()){let i=vt[e.animalId],r=(e.pen===2?this.hasNursery2():this.hasNursery())?.65:1,a=i.hatchSec*r,o=Math.max(0,(t-e.startAt)/1e3),c=Math.min(1,o/a);return{ready:c>=1,pct:c,remSec:Math.max(0,a-o)}}hatchEgg(e){let t=this.camp.incubators.findIndex(a=>a.uid===e);if(t<0)return!1;let i=this.camp.incubators[t];if(!this.getEggProgress(i).ready)return!1;let n=vt[i.animalId],r=i.pen===2?2:1;return this.camp.incubators.splice(t,1),this.camp.animals.push({uid:`ani_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,animalId:i.animalId,pen:r,bornAt:Date.now(),fedCount:0}),this.persist(`\u5B75\u5316 ${n.name}`),this.toast(`\u{1F423} \u7834\u6BBC\u5566\uFF01\u53EF\u611B\u7684 ${n.animalIcon} ${n.name} \u9032\u5165\u7B2C${r===2?"\u4E8C":"\u4E00"}\u7267\u5834\u570D\u6B04\u4E86\uFF01`),!0}getAnimalProgress(e,t=Date.now()){let i=vt[e.animalId],n=typeof e.fedBoost=="number"?e.fedBoost:e.fedCount>0?.5:0,a=(e.pen===2?this.hasNursery2():this.hasNursery())?.65:1,o=n>0?Math.max(.1,1-n):1,c=i.growSec*a*o,l=Math.max(0,(t-e.bornAt)/1e3),h=Math.min(1,l/c);return{ready:h>=1,pct:h,remSec:Math.max(0,c-l),boost:n,effectiveGrowSec:c}}feedAnimal(e,t=null){let i=this.camp.animals.find(d=>d.uid===e);if(!i||i.fedCount>0||this.getAnimalProgress(i).ready)return!1;let n=null;if(t){let d=t.startsWith("crop_")?t:`crop_${t}`;this.getTotalItemCount(d)>0&&Ke[d]?.category==="crop"&&(n=d)}else n=Object.keys(Ke).find(d=>d.startsWith("crop_")&&Ke[d]?.category==="crop"&&this.getTotalItemCount(d)>0);if(!n)return this.toast("\u{1F331} \u80CC\u5305\u8207\u5132\u7269\u7BB1\u90FD\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01"),!1;let r=vt[i.animalId],a=Lt[Ke[n].cropId],o=a?.feedBoost??.5,c=!!(a&&r?.favCrop===a.id),l=c?Math.min(.9,o*1.5):o,h=Math.round(l*100);return this.consumeItem(n,1),i.fedCount=1,i.fedCropId=a?.id||null,i.fedBoost=l,i.fedFav=c,this.persist(`\u9935\u98DF\u52D5\u7269\uFF1A${a?a.name:Ke[n].name}`),this.toast(c?`\u{1F496} \u6700\u611B\u98FC\u6599\uFF01\u9935\u98DF ${a.icon}${a.name} \u6210\u9577\u52A0\u901F ${h}%\uFF01`:`${a?a.icon:"\u{1F955}"} \u9935\u98DF ${Ke[n].name}\uFF08\u50F9\u503C ${a?.sellPrice??0} \u5E63\uFF09\u6210\u529F\uFF01\u52D5\u7269\u6210\u9577\u52A0\u901F ${h}%\uFF01`),!0}getByproductProgress(e,t=Date.now()){let i=vt[e.animalId];if(!i?.byproduct)return null;let n=this.getAnimalProgress(e,t);if(!n.ready)return null;let r=typeof e.lastProdAt=="number"?e.lastProdAt:e.bornAt+n.effectiveGrowSec*1e3,a=Math.max(0,(t-r)/1e3),o=Math.min(1,a/i.byproduct.intervalSec);return{ready:o>=1,pct:o,remSec:Math.max(0,i.byproduct.intervalSec-a),byproduct:i.byproduct}}collectByproduct(e){let t=this.camp.animals.find(n=>n.uid===e);if(!t)return!1;let i=this.getByproductProgress(t);return!i||!i.ready?!1:(t.lastProdAt=Date.now(),this.addItem("bag",i.byproduct.id,1),this.persist(`\u63A1\u6536\u526F\u7522\u7269\uFF1A${i.byproduct.name}`),this.toast(`\u{1F9FA} \u63A1\u6536\u6210\u529F\uFF01\u7372\u5F97 ${i.byproduct.icon} ${i.byproduct.name} x1\uFF01`),!0)}processAnimalToMeat(e){let t=this.camp.animals.findIndex(r=>r.uid===e);if(t<0)return!1;let i=this.camp.animals[t];if(!this.getAnimalProgress(i).ready)return!1;let n=vt[i.animalId];return this.camp.animals.splice(t,1),this.addItem("bag",n.meatId,1),this.camp.stats.raisedAnimals+=1,this.persist(`\u52D5\u7269\u52A0\u5DE5\uFF1A${n.meatName}`),this.toast(`\u{1F4E6} \u6536\u6210\u5B8C\u6210\uFF01\u7372\u5F97 ${n.meatIcon} ${n.meatName} x1\uFF01`),!0}buyItem(e,t=1){let i=Ke[e];if(!i||typeof i.buyPrice!="number")return!1;let n=i.buyPrice*t;return n>0&&this.coins<n?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${n} \u5E63`),!1):(n>0&&this.mutateCoins(-n,`\u8CFC\u8CB7 ${i.name} x${t}`),this.addItem("bag",e,t),this.persist(`\u8CFC\u8CB7 ${i.name}`),this.toast(`\u{1F6D2} \u5DF2\u8CFC\u8CB7 ${i.icon} ${i.name} x${t}`),!0)}sellItem(e,t=1){let i=Ke[e],n=this.camp.bag[e]||0;if(!i||!i.sellPrice||n<t)return!1;this.addItem("bag",e,-t);let r=this.getSellPriceWithBuff(i.sellPrice)*t;return this.mutateCoins(r,`\u8CA9\u8CE3 ${i.name} x${t}`),this.toast(`\u{1F4B0} \u8CE3\u51FA ${i.name} x${t}\uFF0C\u7372\u5F97 +${r} \u5E63\uFF01`),!0}sellAllProduce(){let e=0,t=0;return Object.entries({...this.camp.bag}).forEach(([i,n])=>{let r=Ke[i];!r||!r.sellPrice||n<=0||(r.category==="crop"||r.category==="meat"||r.category==="dish"||r.category==="byproduct")&&(this.addItem("bag",i,-n),e+=this.getSellPriceWithBuff(r.sellPrice)*n,t+=n)}),t===0?(this.toast("\u{1F9FA} \u80CC\u5305\u6C92\u6709\u53EF\u8CA9\u8CE3\u7684\u4F5C\u7269\u3001\u8089\u54C1\u6216\u6599\u7406\u5594\uFF01"),0):(this.mutateCoins(e,`\u78BC\u982D\u4E00\u9375\u6536\u8CFC\uFF08${t} \u4EF6\uFF09`),this.toast(`\u{1F4B0} \u78BC\u982D\u5546\u5E97\u6536\u8CFC\u4E86 ${t} \u4EF6\u5546\u54C1\uFF0C\u9032\u5E33 +${e} \u5E63\uFF01`),e)}buyUpgrade(e){let t=qi.find(r=>r.id===e);if(!t||this.hasUpgrade(e))return!1;let n=(t.requires?Array.isArray(t.requires)?t.requires:[t.requires]:[]).filter(r=>!this.hasUpgrade(r));if(n.length>0){let r=n.map(a=>qi.find(o=>o.id===a)?.name||a).join("\u3001");return this.toast(`\u{1F512} \u9700\u5148\u5B8C\u6210\u524D\u7F6E\u5347\u7D1A\uFF1A${r}`),!1}return this.coins<t.price?(this.toast(`\u{1F4B0} \u91D1\u5E63\u4E0D\u8DB3\uFF01\u9700\u8981 ${t.price} \u5E63`),!1):(this.camp.upgrades.push(e),e.startsWith("tent_lv")&&!this.camp.lastTentClaimAt&&(this.camp.lastTentClaimAt=Date.now()),this.mutateCoins(-t.price,`\u5347\u7D1A\uFF1A${t.name}`),this.toast(`\u{1F389} \u5347\u7D1A\u5B8C\u6210\uFF1A${t.name}\uFF01`),!0)}moveToChest(e,t=1){return(this.camp.bag[e]||0)<t?!1:this.getTotalChestCount()+t>this.getChestCapacity()?(this.toast(`\u{1F4E6} \u5132\u7269\u7BB1\u5DF2\u6EFF\uFF08\u4E0A\u9650 ${this.getChestCapacity()} \u4EF6\uFF09\uFF0C\u53EF\u5347\u7D1A\u64F4\u5BB9\uFF01`),!1):(this.addItem("bag",e,-t),this.addItem("chest",e,t),this.persist("\u5B58\u5165\u5132\u7269\u7BB1"),!0)}takeFromChest(e,t=1){return(this.camp.chest[e]||0)<t?!1:(this.addItem("chest",e,-t),this.addItem("bag",e,t),this.persist("\u53D6\u51FA\u5132\u7269\u7BB1"),!0)}saveCampLayout(e){this.camp.campLayout=e&&typeof e=="object"?JSON.parse(JSON.stringify(e)):null,this.persist("\u8ABF\u6574\u71DF\u5730\u914D\u7F6E")}resetCampLayout(){this.camp.campLayout=null,this.persist("\u6062\u5FA9\u9810\u8A2D\u71DF\u5730\u914D\u7F6E")}};var Vt={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qt={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var Ch=1,Il=2,Fi=3,an=0,Gt=1,hn=2;var Dl=2;var Mn=100;var Lo=204,Io=205;var Ph=0,_d=1,xd=2,sn=0,Ed=1,Md=2,bd=3,Ul=4,wd=5,Sd=6;var Lh=300,hs=301,ds=302,Do=303,Uo=304,Da=306,on=1e3,zi=1001,Ho=1002,jt=1003,Yl=1004;var ja=1005;var Jt=1006,Td=1007;var qr=1008;var Sn=1009;var Hl=1012,Ih=1013,en=1014,tn=1015,Ws=1016,Dh=1017,Uh=1018,Tn=1020;var Ti=1023;var Rn=1026,us=1027,Hh=1028,Nh=1029;var Bh=1031,Oh=1033,$a=33776,qa=33777,Ya=33778,Za=33779,Zl=35840,Jl=35841,Kl=35842,Ql=35843,kh=36196,ec=37492,tc=37496,ic=37808,nc=37809,sc=37810,rc=37811,ac=37812,oc=37813,lc=37814,cc=37815,hc=37816,dc=37817,uc=37818,pc=37819,fc=37820,mc=37821,Ja=36492,gc=36494,yc=36495;var vc=36284,_c=36285,xc=36286;var Yr=2300,Zr=2301,Ka=2302,Ec=2400,Mc=2401,bc=2402;var Gh=3e3,An=3001;var Ri="",_t="srgb",Vi="srgb-linear",Nl="display-p3",Ua="display-p3-linear",Jr="linear",ht="srgb",Kr="rec709",Qr="p3";var Gn=7680;var No=35044;var wc="300 es",Bo=1035,ps=2e3,ea=2001,Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,r=i.length;n<r;n++)i[n].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sc=1234567,os=Math.PI/180,Xs=180/Math.PI;function Ci(){let s=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Bt[255&s]+Bt[s>>8&255]+Bt[s>>16&255]+Bt[s>>24&255]+"-"+Bt[255&e]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[63&t|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[255&i]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]).toLowerCase()}function bt(s,e,t){return Math.max(e,Math.min(t,s))}function Oo(s,e){return(s%e+e)%e}function Os(s,e,t){return(1-t)*s+t*e}function ko(s){return(s&s-1)==0&&s!==0}function ta(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ai(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function rt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(4294967295*s);case Uint16Array:return Math.round(65535*s);case Uint8Array:return Math.round(255*s);case Int32Array:return Math.round(2147483647*s);case Int16Array:return Math.round(32767*s);case Int8Array:return Math.round(127*s);default:throw new Error("Invalid component type.")}}var xt={DEG2RAD:os,RAD2DEG:Xs,generateUUID:Ci,clamp:bt,euclideanModulo:Oo,mapLinear:function(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)},inverseLerp:function(s,e,t){return s!==e?(t-s)/(e-s):0},lerp:Os,damp:function(s,e,t,i){return Os(s,e,1-Math.exp(-t*i))},pingpong:function(s,e=1){return e-Math.abs(Oo(s,2*e)-e)},smoothstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*(3-2*s)},smootherstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*s*(s*(6*s-15)+10)},randInt:function(s,e){return s+Math.floor(Math.random()*(e-s+1))},randFloat:function(s,e){return s+Math.random()*(e-s)},randFloatSpread:function(s){return s*(.5-Math.random())},seededRandom:function(s){s!==void 0&&(Sc=s);let e=Sc+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(s){return s*os},radToDeg:function(s){return s*Xs},isPowerOfTwo:ko,ceilPowerOfTwo:function(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))},floorPowerOfTwo:ta,setQuaternionFromProperEuler:function(s,e,t,i,n){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),m=a((i-e)/2);switch(n){case"XYX":s.set(o*h,c*d,c*u,o*l);break;case"YZY":s.set(c*u,o*h,c*d,o*l);break;case"ZXZ":s.set(c*d,c*u,o*h,o*l);break;case"XZX":s.set(o*h,c*m,c*p,o*l);break;case"YXY":s.set(c*p,o*h,c*m,o*l);break;case"ZYZ":s.set(c*m,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}},normalize:rt,denormalize:Ai},ge=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class s{constructor(e,t,i,n,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,c,l)}set(e,t,i,n,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],p=i[5],m=i[8],y=n[0],f=n[3],_=n[6],g=n[1],v=n[4],x=n[7],M=n[2],E=n[5],b=n[8];return r[0]=a*y+o*g+c*M,r[3]=a*f+o*v+c*E,r[6]=a*_+o*x+c*b,r[1]=l*y+h*g+d*M,r[4]=l*f+h*v+d*E,r[7]=l*_+h*x+d*b,r[2]=u*y+p*g+m*M,r[5]=u*f+p*v+m*E,r[8]=u*_+p*x+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+n*r*l-n*a*c}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,p=l*r-a*c,m=t*d+i*u+n*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=d*y,e[1]=(n*l-h*i)*y,e[2]=(o*i-n*a)*y,e[3]=u*y,e[4]=(h*t-n*c)*y,e[5]=(n*r-o*t)*y,e[6]=p*y,e[7]=(i*c-l*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-n*l,n*c,-n*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Qa.makeScale(e,t)),this}rotate(e){return this.premultiply(Qa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qa=new qe;function Fh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ia(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rd(){let s=ia("canvas");return s.style.display="block",s}var Tc={};function ks(s){s in Tc||(Tc[s]=!0,console.warn(s))}var Rc=new qe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ac=new qe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),pr={[Vi]:{transfer:Jr,primaries:Kr,toReference:s=>s,fromReference:s=>s},[_t]:{transfer:ht,primaries:Kr,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Ua]:{transfer:Jr,primaries:Qr,toReference:s=>s.applyMatrix3(Ac),fromReference:s=>s.applyMatrix3(Rc)},[Nl]:{transfer:ht,primaries:Qr,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Ac),fromReference:s=>s.applyMatrix3(Rc).convertLinearToSRGB()}},Ad=new Set([Vi,Ua]),at={enabled:!0,_workingColorSpace:Vi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Ad.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let i=pr[e].toReference;return(0,pr[t].fromReference)(i(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return pr[s].primaries},getTransfer:function(s){return s===Ri?Jr:pr[s].transfer}};function ls(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function eo(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var Fn,na=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fn===void 0&&(Fn=ia("canvas")),Fn.width=e.width,Fn.height=e.height;let i=Fn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Fn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ia("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=255*ls(r[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*ls(t[i]/255)):t[i]=ls(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cd=0,sa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Ci(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(to(n[a].image)):r.push(to(n[a]))}else r=to(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function to(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?na.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pd=0,ii=class s extends Pi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=1001,n=1001,r=1006,a=1008,o=1023,c=1009,l=s.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Ci(),this.name="",this.source=new sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(ks("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===An?_t:Ri),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case on:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case Ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case on:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case Ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ks("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===_t?An:Gh}set encoding(e){ks("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===An?_t:Ri}};ii.DEFAULT_IMAGE=null,ii.DEFAULT_MAPPING=Lh,ii.DEFAULT_ANISOTROPY=1;var ct=class s{constructor(e=0,t=0,i=0,n=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],m=c[9],y=c[2],f=c[6],_=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(m+f)<.1&&Math.abs(l+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,x=(p+1)/2,M=(_+1)/2,E=(h+u)/4,b=(d+y)/4,T=(m+f)/4;return v>x&&v>M?v<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(v),n=E/i,r=b/i):x>M?x<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(x),i=E/n,r=T/n):M<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(M),i=b/r,n=T/r),this.set(i,n,r,t),this}let g=Math.sqrt((f-m)*(f-m)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(g)<.001&&(g=1),this.x=(f-m)/g,this.y=(d-y)/g,this.z=(u-h)/g,this.w=Math.acos((l+p+_-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Go=class extends Pi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let n={width:e,height:t,depth:1};i.encoding!==void 0&&(ks("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===An?_t:Ri),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new ii(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new sa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wi=class extends Go{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ra=class extends ii{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=jt,this.minFilter=jt,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fo=class extends ii{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=jt,this.minFilter=jt,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],d=i[n+3],u=r[a+0],p=r[a+1],m=r[a+2],y=r[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=m,void(e[t+3]=y);if(d!==y||c!==u||l!==p||h!==m){let f=1-o,_=c*u+l*p+h*m+d*y,g=_>=0?1:-1,v=1-_*_;if(v>Number.EPSILON){let M=Math.sqrt(v),E=Math.atan2(M,_*g);f=Math.sin(f*E)/M,o=Math.sin(o*E)/M}let x=o*g;if(c=c*f+u*x,l=l*f+p*x,h=h*f+m*x,d=d*f+y*x,f===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=M,l*=M,h*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],d=r[a],u=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+h*d+c*p-l*u,e[t+1]=c*m+h*u+l*d-o*p,e[t+2]=l*m+h*p+o*u-c*d,e[t+3]=h*m-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),d=o(r/2),u=c(i/2),p=c(n/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d-u*p*m;break;case"YXZ":this._x=u*h*d+l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d+u*p*m;break;case"ZXY":this._x=u*h*d-l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d-u*p*m;break;case"ZYX":this._x=u*h*d-l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d+u*p*m;break;case"YZX":this._x=u*h*d+l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d-u*p*m;break;case"XZY":this._x=u*h*d-l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-n)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-l)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-n)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+n*l-r*c,this._y=n*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),n=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(n),i*Math.sin(r),i*Math.cos(r),t*Math.sin(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(e=0,t=0,i=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*n-o*i),h=2*(o*t-r*n),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=n+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return io.copy(this).projectOnVector(e),this.sub(io)}reflect(e){return this.sub(io.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},io=new P,Cc=new ni,Li=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fr.copy(i.boundingBox)),fr.applyMatrix4(e.matrixWorld),this.union(fr)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cs),mr.subVectors(this.max,Cs),zn.subVectors(e.a,Cs),Vn.subVectors(e.b,Cs),Wn.subVectors(e.c,Cs),Yi.subVectors(Vn,zn),Zi.subVectors(Wn,Vn),yn.subVectors(zn,Wn);let t=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-yn.z,yn.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,yn.z,0,-yn.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-yn.y,yn.x,0];return!!no(t,zn,Vn,Wn,mr)&&(t=[1,0,0,0,1,0,0,0,1],!!no(t,zn,Vn,Wn,mr)&&(gr.crossVectors(Yi,Zi),t=[gr.x,gr.y,gr.z],no(t,zn,Vn,Wn,mr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(gi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ni=[new P,new P,new P,new P,new P,new P,new P,new P],gi=new P,fr=new Li,zn=new P,Vn=new P,Wn=new P,Yi=new P,Zi=new P,yn=new P,Cs=new P,mr=new P,gr=new P,vn=new P;function no(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){vn.fromArray(s,r);let o=n.x*Math.abs(vn.x)+n.y*Math.abs(vn.y)+n.z*Math.abs(vn.z),c=e.dot(vn),l=t.dot(vn),h=i.dot(vn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ld=new Li,Ps=new P,so=new P,Ii=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ld.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ps.subVectors(e,this.center);let t=Ps.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(Ps,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ps.copy(e.center).add(so)),this.expandByPoint(Ps.copy(e.center).sub(so))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bi=new P,ro=new P,yr=new P,Ji=new P,ao=new P,vr=new P,oo=new P,Xi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){ro.copy(e).add(t).multiplyScalar(.5),yr.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(ro);let r=.5*e.distanceTo(t),a=-this.direction.dot(yr),o=Ji.dot(this.direction),c=-Ji.dot(yr),l=Ji.lengthSq(),h=Math.abs(1-a*a),d,u,p,m;if(h>0)if(d=a*c-o,u=a*o-c,m=r*h,d>=0)if(u>=-m)if(u<=m){let y=1/h;d*=y,u*=y,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(ro).addScaledVector(yr,u),p}intersectSphere(e,t){Bi.subVectors(e.center,this.origin);let i=Bi.dot(this.direction),n=Bi.dot(Bi)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,n=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,n=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>n?null:((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>n?null:((o>i||i!=i)&&(i=o),(c<n||n!=n)&&(n=c),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,i,n,r){ao.subVectors(t,e),vr.subVectors(i,e),oo.crossVectors(ao,vr);let a,o=this.direction.dot(oo);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Ji.subVectors(this.origin,e);let c=a*this.direction.dot(vr.crossVectors(Ji,vr));if(c<0)return null;let l=a*this.direction.dot(ao.cross(Ji));if(l<0||c+l>o)return null;let h=-a*Ji.dot(oo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class s{constructor(e,t,i,n,r,a,o,c,l,h,d,u,p,m,y,f){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,c,l,h,d,u,p,m,y,f)}set(e,t,i,n,r,a,o,c,l,h,d,u,p,m,y,f){let _=this.elements;return _[0]=e,_[4]=t,_[8]=i,_[12]=n,_[1]=r,_[5]=a,_[9]=o,_[13]=c,_[2]=l,_[6]=h,_[10]=d,_[14]=u,_[3]=p,_[7]=m,_[11]=y,_[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/Xn.setFromMatrixColumn(e,0).length(),r=1/Xn.setFromMatrixColumn(e,1).length(),a=1/Xn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,m=o*h,y=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+m*l,t[5]=u-y*l,t[9]=-o*c,t[2]=y-u*l,t[6]=m+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,p=c*d,m=l*h,y=l*d;t[0]=u+y*o,t[4]=m*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=y+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,p=c*d,m=l*h,y=l*d;t[0]=u-y*o,t[4]=-a*d,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,p=a*d,m=o*h,y=o*d;t[0]=c*h,t[4]=m*l-p,t[8]=u*l+y,t[1]=c*d,t[5]=y*l+u,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,m=o*c,y=o*l;t[0]=c*h,t[4]=y-u*d,t[8]=m*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+m,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*c,p=a*l,m=o*c,y=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+y,t[5]=a*h,t[9]=p*d-m,t[2]=m*d-p,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Id,e,Dd)}lookAt(e,t,i){let n=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Ki.crossVectors(i,ei),Ki.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Ki.crossVectors(i,ei)),Ki.normalize(),_r.crossVectors(ei,Ki),n[0]=Ki.x,n[4]=_r.x,n[8]=ei.x,n[1]=Ki.y,n[5]=_r.y,n[9]=ei.y,n[2]=Ki.z,n[6]=_r.z,n[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],p=i[13],m=i[2],y=i[6],f=i[10],_=i[14],g=i[3],v=i[7],x=i[11],M=i[15],E=n[0],b=n[4],T=n[8],I=n[12],D=n[1],V=n[5],L=n[9],U=n[13],H=n[2],X=n[6],oe=n[10],$=n[14],O=n[3],k=n[7],G=n[11],Z=n[15];return r[0]=a*E+o*D+c*H+l*O,r[4]=a*b+o*V+c*X+l*k,r[8]=a*T+o*L+c*oe+l*G,r[12]=a*I+o*U+c*$+l*Z,r[1]=h*E+d*D+u*H+p*O,r[5]=h*b+d*V+u*X+p*k,r[9]=h*T+d*L+u*oe+p*G,r[13]=h*I+d*U+u*$+p*Z,r[2]=m*E+y*D+f*H+_*O,r[6]=m*b+y*V+f*X+_*k,r[10]=m*T+y*L+f*oe+_*G,r[14]=m*I+y*U+f*$+_*Z,r[3]=g*E+v*D+x*H+M*O,r[7]=g*b+v*V+x*X+M*k,r[11]=g*T+v*L+x*oe+M*G,r[15]=g*I+v*U+x*$+M*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+r*c*d-n*l*d-r*o*u+i*l*u+n*o*p-i*c*p)+e[7]*(+t*c*p-t*l*u+r*a*u-n*a*p+n*l*h-r*c*h)+e[11]*(+t*l*d-t*o*p-r*a*d+i*a*p+r*o*h-i*l*h)+e[15]*(-n*o*h-t*c*d+t*o*u+n*a*d-i*a*u+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],p=e[11],m=e[12],y=e[13],f=e[14],_=e[15],g=d*f*l-y*u*l+y*c*p-o*f*p-d*c*_+o*u*_,v=m*u*l-h*f*l-m*c*p+a*f*p+h*c*_-a*u*_,x=h*y*l-m*d*l+m*o*p-a*y*p-h*o*_+a*d*_,M=m*d*c-h*y*c-m*o*u+a*y*u+h*o*f-a*d*f,E=t*g+i*v+n*x+r*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/E;return e[0]=g*b,e[1]=(y*u*r-d*f*r-y*n*p+i*f*p+d*n*_-i*u*_)*b,e[2]=(o*f*r-y*c*r+y*n*l-i*f*l-o*n*_+i*c*_)*b,e[3]=(d*c*r-o*u*r-d*n*l+i*u*l+o*n*p-i*c*p)*b,e[4]=v*b,e[5]=(h*f*r-m*u*r+m*n*p-t*f*p-h*n*_+t*u*_)*b,e[6]=(m*c*r-a*f*r-m*n*l+t*f*l+a*n*_-t*c*_)*b,e[7]=(a*u*r-h*c*r+h*n*l-t*u*l-a*n*p+t*c*p)*b,e[8]=x*b,e[9]=(m*d*r-h*y*r-m*i*p+t*y*p+h*i*_-t*d*_)*b,e[10]=(a*y*r-m*o*r+m*i*l-t*y*l-a*i*_+t*o*_)*b,e[11]=(h*o*r-a*d*r-h*i*l+t*d*l+a*i*p-t*o*p)*b,e[12]=M*b,e[13]=(h*y*n-m*d*n+m*i*u-t*y*u-h*i*f+t*d*f)*b,e[14]=(m*o*n-a*y*n-m*i*c+t*y*c+a*i*f-t*o*f)*b,e[15]=(a*d*n-h*o*n+h*i*c-t*d*c-a*i*u+t*o*u)*b,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,p=r*h,m=r*d,y=a*h,f=a*d,_=o*d,g=c*l,v=c*h,x=c*d,M=i.x,E=i.y,b=i.z;return n[0]=(1-(y+_))*M,n[1]=(p+x)*M,n[2]=(m-v)*M,n[3]=0,n[4]=(p-x)*E,n[5]=(1-(u+_))*E,n[6]=(f+g)*E,n[7]=0,n[8]=(m+v)*b,n[9]=(f-g)*b,n[10]=(1-(u+y))*b,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,r=Xn.set(n[0],n[1],n[2]).length(),a=Xn.set(n[4],n[5],n[6]).length(),o=Xn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),e.x=n[12],e.y=n[13],e.z=n[14],yi.copy(this);let c=1/r,l=1/a,h=1/o;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=l,yi.elements[5]*=l,yi.elements[6]*=l,yi.elements[8]*=h,yi.elements[9]*=h,yi.elements[10]*=h,t.setFromRotationMatrix(yi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,n,r,a,o=2e3){let c=this.elements,l=2*r/(t-e),h=2*r/(i-n),d=(t+e)/(t-e),u=(i+n)/(i-n),p,m;if(o===ps)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else{if(o!==ea)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-r),m=-a*r/(a-r)}return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=2e3){let c=this.elements,l=1/(t-e),h=1/(i-n),d=1/(a-r),u=(t+e)*l,p=(i+n)*h,m,y;if(o===ps)m=(a+r)*d,y=-2*d;else{if(o!==ea)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=r*d,y=-1*d}return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=y,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Xn=new P,yi=new $e,Id=new P(0,0,0),Dd=new P(1,1,1),Ki=new P,_r=new P,ei=new P,Pc=new $e,Lc=new ni,aa=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],d=n[2],u=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-bt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Pc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lc.setFromEuler(this),this.setFromQuaternion(Lc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};aa.DEFAULT_ORDER="XYZ";var js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Ud=0,Ic=new P,jn=new ni,Oi=new $e,xr=new P,Ls=new P,Hd=new P,Nd=new ni,Dc=new P(1,0,0),Uc=new P(0,1,0),Hc=new P(0,0,1),Bd={type:"added"},Od={type:"removed"},Dt=class s extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new aa,i=new ni,n=new P(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new $e},normalMatrix:{value:new qe}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return jn.setFromAxisAngle(e,t),this.quaternion.multiply(jn),this}rotateOnWorldAxis(e,t){return jn.setFromAxisAngle(e,t),this.quaternion.premultiply(jn),this}rotateX(e){return this.rotateOnAxis(Dc,e)}rotateY(e){return this.rotateOnAxis(Uc,e)}rotateZ(e){return this.rotateOnAxis(Hc,e)}translateOnAxis(e,t){return Ic.copy(e).applyQuaternion(this.quaternion),this.position.add(Ic.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dc,e)}translateY(e){return this.translateOnAxis(Uc,e)}translateZ(e){return this.translateOnAxis(Hc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xr.copy(e):xr.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Ls,xr,this.up):Oi.lookAt(xr,Ls,this.up),this.quaternion.setFromRotationMatrix(Oi),n&&(Oi.extractRotation(n.matrixWorld),jn.setFromRotationMatrix(Oi),this.quaternion.premultiply(jn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Bd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Od)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,e,Hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,Nd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++){let r=t[i];r.matrixWorldAutoUpdate!==!0&&e!==!0||r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++){let o=n[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxGeometryCount=this._maxGeometryCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};Dt.DEFAULT_UP=new P(0,1,0),Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vi=new P,ki=new P,lo=new P,Gi=new P,$n=new P,qn=new P,Nc=new P,co=new P,ho=new P,uo=new P,Er=!1,nn=class s{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),vi.subVectors(e,t),n.cross(vi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){vi.subVectors(n,t),ki.subVectors(i,t),lo.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(ki),c=vi.dot(lo),l=ki.dot(ki),h=ki.dot(lo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-p-m,m,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Gi)!==null&&Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getUV(e,t,i,n,r,a,o,c){return Er===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Er=!0),this.getInterpolation(e,t,i,n,r,a,o,c)}static getInterpolation(e,t,i,n,r,a,o,c){return this.getBarycoord(e,t,i,n,Gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gi.x),c.addScaledVector(a,Gi.y),c.addScaledVector(o,Gi.z),c)}static isFrontFacing(e,t,i,n){return vi.subVectors(i,t),ki.subVectors(e,t),vi.cross(ki).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),.5*vi.cross(ki).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,n,r){return Er===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Er=!0),s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;$n.subVectors(n,i),qn.subVectors(r,i),co.subVectors(e,i);let c=$n.dot(co),l=qn.dot(co);if(c<=0&&l<=0)return t.copy(i);ho.subVectors(e,n);let h=$n.dot(ho),d=qn.dot(ho);if(h>=0&&d<=h)return t.copy(n);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector($n,a);uo.subVectors(e,r);let p=$n.dot(uo),m=qn.dot(uo);if(m>=0&&p<=m)return t.copy(r);let y=p*l-c*m;if(y<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(qn,o);let f=h*m-p*d;if(f<=0&&d-h>=0&&p-m>=0)return Nc.subVectors(r,n),o=(d-h)/(d-h+(p-m)),t.copy(n).addScaledVector(Nc,o);let _=1/(f+y+u);return a=y*_,o=u*_,t.copy(i).addScaledVector($n,a).addScaledVector(qn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function po(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+6*(e-s)*t:t<.5?e:t<2/3?s+6*(e-s)*(2/3-t):s}var Le=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=at.workingColorSpace){if(e=Oo(e,1),t=bt(t,0,1),i=bt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=po(a,r,e+1/3),this.g=po(a,r,e),this.b=po(a,r,e-1/3)}return at.toWorkingColorSpace(this,n),this}setStyle(e,t=_t){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let i=zh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=eo(e.r),this.g=eo(e.g),this.b=eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return at.fromWorkingColorSpace(Ot.copy(this),e),65536*Math.round(bt(255*Ot.r,0,255))+256*Math.round(bt(255*Ot.g,0,255))+Math.round(bt(255*Ot.b,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(Ot.copy(this),t);let i=Ot.r,n=Ot.g,r=Ot.b,a=Math.max(i,n,r),o=Math.min(i,n,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(n-r)/d+(n<r?6:0);break;case n:c=(r-i)/d+2;break;case r:c=(i-n)/d+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=_t){at.fromWorkingColorSpace(Ot.copy(this),e);let t=Ot.r,i=Ot.g,n=Ot.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(Mr);let i=Os(Qi.h,Mr.h,t),n=Os(Qi.s,Mr.s,t),r=Os(Qi.l,Mr.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new Le;Le.NAMES=zh;var kd=0,xi=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=1,this.side=an,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lo,this.blendDst=Io,this.blendEquation=Mn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gn,this.stencilZFail=Gn,this.stencilZPass=Gn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==an&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Lo&&(i.blendSrc=this.blendSrc),this.blendDst!==Io&&(i.blendDst=this.blendDst),this.blendEquation!==Mn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ft=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sf=Gd();function Gd(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[256|c]=32768,n[c]=24,n[256|c]=24):l<-14?(i[c]=1024>>-l-14,i[256|c]=1024>>-l-14|32768,n[c]=-l-1,n[256|c]=-l-1):l<=15?(i[c]=l+15<<10,i[256|c]=l+15<<10|32768,n[c]=13,n[256|c]=13):l<128?(i[c]=31744,i[256|c]=64512,n[c]=24,n[256|c]=24):(i[c]=31744,i[256|c]=64512,n[c]=13,n[256|c]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(8388608&l)==0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}var Mt=new P,br=new ge,wt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=No,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)br.fromBufferAttribute(this,t),br.applyMatrix3(e),this.setXY(t,br.x,br.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ai(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),n=rt(n,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==No&&(e.usage=this.usage),e}};var oa=class extends wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var la=class extends wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ne=class extends wt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Fd=0,ci=new $e,fo=new Dt,Yn=new P,ti=new Li,Is=new Li,It=new P,st=class s extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fh(e)?la:oa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,i){return ci.makeTranslation(e,t,i),this.applyMatrix4(ci),this}scale(e,t,i){return ci.makeScale(e,t,i),this.applyMatrix4(ci),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yn).negate(),this.translate(Yn.x,Yn.y,Yn.z),this}setFromPoints(e){let t=[];for(let i=0,n=e.length;i<n;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ne(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new P,1/0);if(e){let i=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Is.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(ti.min,Is.min),ti.expandByPoint(It),It.addVectors(ti.max,Is.max),ti.expandByPoint(It)):(ti.expandByPoint(Is.min),ti.expandByPoint(Is.max))}ti.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)It.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(It));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)It.fromBufferAttribute(o,l),c&&(Yn.fromBufferAttribute(e,l),It.add(Yn)),n=Math.max(n,i.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,n=t.position.array,r=t.normal.array,a=t.uv.array,o=n.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let D=0;D<o;D++)l[D]=new P,h[D]=new P;let d=new P,u=new P,p=new P,m=new ge,y=new ge,f=new ge,_=new P,g=new P;function v(D,V,L){d.fromArray(n,3*D),u.fromArray(n,3*V),p.fromArray(n,3*L),m.fromArray(a,2*D),y.fromArray(a,2*V),f.fromArray(a,2*L),u.sub(d),p.sub(d),y.sub(m),f.sub(m);let U=1/(y.x*f.y-f.x*y.y);isFinite(U)&&(_.copy(u).multiplyScalar(f.y).addScaledVector(p,-y.y).multiplyScalar(U),g.copy(p).multiplyScalar(y.x).addScaledVector(u,-f.x).multiplyScalar(U),l[D].add(_),l[V].add(_),l[L].add(_),h[D].add(g),h[V].add(g),h[L].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:i.length}]);for(let D=0,V=x.length;D<V;++D){let L=x[D],U=L.start;for(let H=U,X=U+L.count;H<X;H+=3)v(i[H+0],i[H+1],i[H+2])}let M=new P,E=new P,b=new P,T=new P;function I(D){b.fromArray(r,3*D),T.copy(b);let V=l[D];M.copy(V),M.sub(b.multiplyScalar(b.dot(V))).normalize(),E.crossVectors(T,V);let L=E.dot(h[D])<0?-1:1;c[4*D]=M.x,c[4*D+1]=M.y,c[4*D+2]=M.z,c[4*D+3]=L}for(let D=0,V=x.length;D<V;++D){let L=x[D],U=L.start;for(let H=U,X=U+L.count;H<X;H+=3)I(i[H+0]),I(i[H+1]),I(i[H+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let n=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,d=new P;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),y=e.getX(u+1),f=e.getX(u+2);n.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,f),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,f),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)n.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,m=0;for(let y=0,f=c.length;y<f;y++){p=o.isInterleavedBufferAttribute?c[y]*o.data.stride+o.offset:c[y]*h;for(let _=0;_<h;_++)u[m++]=l[p++]}return new wt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let c=e(n[o],i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=e(l[h],i);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(n[c]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bc=new $e,_n=new Xi,wr=new Ii,Oc=new P,Zn=new P,Jn=new P,Kn=new P,mo=new P,Sr=new P,Tr=new ge,Rr=new ge,Ar=new ge,kc=new P,Gc=new P,Fc=new P,Cr=new P,Pr=new P,R=class extends Dt{constructor(e=new st,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){Sr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(mo.fromBufferAttribute(d,e),a?Sr.addScaledVector(mo,h):Sr.addScaledVector(mo.sub(t),h))}t.add(Sr)}return t}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),wr.copy(i.boundingSphere),wr.applyMatrix4(r),_n.copy(e.ray).recast(e.near),wr.containsPoint(_n.origin)===!1&&(_n.intersectSphere(wr,Oc)===null||_n.origin.distanceToSquared(Oc)>(e.far-e.near)**2))return;Bc.copy(r).invert(),_n.copy(e.ray).applyMatrix4(Bc),i.boundingBox!==null&&_n.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,_n)}}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let f=u[m],_=a[f.materialIndex];for(let g=Math.max(f.start,p.start),v=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));g<v;g+=3)n=Lr(this,_,e,i,l,h,d,o.getX(g),o.getX(g+1),o.getX(g+2)),n&&(n.faceIndex=Math.floor(g/3),n.face.materialIndex=f.materialIndex,t.push(n))}else for(let m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);m<y;m+=3)n=Lr(this,a,e,i,l,h,d,o.getX(m),o.getX(m+1),o.getX(m+2)),n&&(n.faceIndex=Math.floor(m/3),t.push(n));else if(c!==void 0)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let f=u[m],_=a[f.materialIndex];for(let g=Math.max(f.start,p.start),v=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));g<v;g+=3)n=Lr(this,_,e,i,l,h,d,g,g+1,g+2),n&&(n.faceIndex=Math.floor(g/3),n.face.materialIndex=f.materialIndex,t.push(n))}else for(let m=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);m<y;m+=3)n=Lr(this,a,e,i,l,h,d,m,m+1,m+2),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}};function Lr(s,e,t,i,n,r,a,o,c,l){s.getVertexPosition(o,Zn),s.getVertexPosition(c,Jn),s.getVertexPosition(l,Kn);let h=(function(d,u,p,m,y,f,_,g){let v;if(v=u.side===Gt?m.intersectTriangle(_,f,y,!0,g):m.intersectTriangle(y,f,_,u.side===an,g),v===null)return null;Pr.copy(g),Pr.applyMatrix4(d.matrixWorld);let x=p.ray.origin.distanceTo(Pr);return x<p.near||x>p.far?null:{distance:x,point:Pr.clone(),object:d}})(s,e,t,i,Zn,Jn,Kn,Cr);if(h){n&&(Tr.fromBufferAttribute(n,o),Rr.fromBufferAttribute(n,c),Ar.fromBufferAttribute(n,l),h.uv=nn.getInterpolation(Cr,Zn,Jn,Kn,Tr,Rr,Ar,new ge)),r&&(Tr.fromBufferAttribute(r,o),Rr.fromBufferAttribute(r,c),Ar.fromBufferAttribute(r,l),h.uv1=nn.getInterpolation(Cr,Zn,Jn,Kn,Tr,Rr,Ar,new ge),h.uv2=h.uv1),a&&(kc.fromBufferAttribute(a,o),Gc.fromBufferAttribute(a,c),Fc.fromBufferAttribute(a,l),h.normal=nn.getInterpolation(Cr,Zn,Jn,Kn,kc,Gc,Fc,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new P,materialIndex:0};nn.getNormal(Zn,Jn,Kn,d.normal),h.face=d}return h}var re=class s extends st{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,p=0;function m(y,f,_,g,v,x,M,E,b,T,I){let D=x/b,V=M/T,L=x/2,U=M/2,H=E/2,X=b+1,oe=T+1,$=0,O=0,k=new P;for(let G=0;G<oe;G++){let Z=G*V-U;for(let _e=0;_e<X;_e++){let w=_e*D-L;k[y]=w*g,k[f]=Z*v,k[_]=H,l.push(k.x,k.y,k.z),k[y]=0,k[f]=0,k[_]=E>0?1:-1,h.push(k.x,k.y,k.z),d.push(_e/b),d.push(1-G/T),$+=1}}for(let G=0;G<T;G++)for(let Z=0;Z<b;Z++){let _e=u+Z+X*G,w=u+Z+X*(G+1),A=u+(Z+1)+X*(G+1),F=u+(Z+1)+X*G;c.push(_e,w,F),c.push(w,A,F),O+=6}o.addGroup(p,O,I),p+=O,u+=$}m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,n,a,2),m("x","z","y",1,-1,e,i,-t,n,a,3),m("x","y","z",1,-1,e,t,i,n,r,4),m("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fs(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Xt(s){let e={};for(let t=0;t<s.length;t++){let i=fs(s[t]);for(let n in i)e[n]=i[n]}return e}function Vh(s){return s.getRenderTarget()===null?s.outputColorSpace:at.workingColorSpace}var zd={clone:fs,merge:Xt},ji=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:"m4",value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},$s=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=ps}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},kt=class extends $s{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Xs*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*os*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Xs*Math.atan(Math.tan(.5*os*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*os*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/c,t-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qn=-90,zo=class extends Dt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new kt(Qn,1,e,t);n.layers=this.layers,this.add(n);let r=new kt(Qn,1,e,t);r.layers=this.layers,this.add(r);let a=new kt(Qn,1,e,t);a.layers=this.layers,this.add(a);let o=new kt(Qn,1,e,t);o.layers=this.layers,this.add(o);let c=new kt(Qn,1,e,t);c.layers=this.layers,this.add(c);let l=new kt(Qn,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ps)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==ea)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,r),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,c),e.setRenderTarget(i,4,n),e.render(t,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ca=class extends ii{constructor(e,t,i,n,r,a,o,c,l,h){super(e=e!==void 0?e:[],t=t!==void 0?t:hs,i,n,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vo=class extends Wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];t.encoding!==void 0&&(ks("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===An?_t:Ri),this.texture=new ca(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Jt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new re(5,5,5),r=new ji({name:"CubemapFromEquirect",uniforms:fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gt,blending:0});r.uniforms.tEquirect.value=t;let a=new R(n,r),o=t.minFilter;return t.minFilter===qr&&(t.minFilter=Jt),new zo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}},go=new P,Vd=new P,Wd=new qe,$t=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=go.subVectors(i,t).cross(Vd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(go),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Wd.getNormalMatrix(e),n=this.coplanarPoint(go).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},xn=new Ii,Ir=new P,ms=class{constructor(e=new $t,t=new $t,i=new $t,n=new $t,r=new $t,a=new $t){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,r=n[0],a=n[1],o=n[2],c=n[3],l=n[4],h=n[5],d=n[6],u=n[7],p=n[8],m=n[9],y=n[10],f=n[11],_=n[12],g=n[13],v=n[14],x=n[15];if(i[0].setComponents(c-r,u-l,f-p,x-_).normalize(),i[1].setComponents(c+r,u+l,f+p,x+_).normalize(),i[2].setComponents(c+a,u+h,f+m,x+g).normalize(),i[3].setComponents(c-a,u-h,f-m,x-g).normalize(),i[4].setComponents(c-o,u-d,f-y,x-v).normalize(),t===ps)i[5].setComponents(c+o,u+d,f+y,x+v).normalize();else{if(t!==ea)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,d,y,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xn)}intersectsSprite(e){return xn.center.set(0,0,0),xn.radius=.7071067811865476,xn.applyMatrix4(e.matrixWorld),this.intersectsSphere(xn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Ir.x=n.normal.x>0?e.max.x:e.min.x,Ir.y=n.normal.y>0?e.max.y:e.min.y,Ir.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Wh(){let s=null,e=!1,t=null,i=null;function n(r,a){t(r,a),i=s.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Xd(s,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),i.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=i.get(n);r&&(s.deleteBuffer(r.buffer),i.delete(n))},update:function(n,r){if(n.isGLBufferAttribute){let o=i.get(n);return void((!o||o.version<n.version)&&i.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}n.isInterleavedBufferAttribute&&(n=n.data);let a=i.get(n);if(a===void 0)i.set(n,(function(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=s.createBuffer(),p;if(s.bindBuffer(c,u),s.bufferData(c,l,h),o.onUploadCallback(),l instanceof Float32Array)p=s.FLOAT;else if(l instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=s.HALF_FLOAT}else p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else{if(!(l instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);p=s.UNSIGNED_BYTE}return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}})(n,r));else if(a.version<n.version){if(a.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,c,l){let h=c.array,d=c._updateRange,u=c.updateRanges;if(s.bindBuffer(l,o),d.count===-1&&u.length===0&&s.bufferSubData(l,0,h),u.length!==0){for(let p=0,m=u.length;p<m;p++){let y=u[p];t?s.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count):s.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h.subarray(y.start,y.start+y.count))}c.clearUpdateRanges()}d.count!==-1&&(t?s.bufferSubData(l,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):s.bufferSubData(l,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),c.onUploadCallback()})(a.buffer,n,r),a.version=n.version}}}}var Kt=class s extends st{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,d=e/o,u=t/c,p=[],m=[],y=[],f=[];for(let _=0;_<h;_++){let g=_*u-a;for(let v=0;v<l;v++){let x=v*d-r;m.push(x,-g,0),y.push(0,0,1),f.push(v/o),f.push(1-_/c)}}for(let _=0;_<c;_++)for(let g=0;g<o;g++){let v=g+l*_,x=g+l*(_+1),M=g+1+l*(_+1),E=g+1+l*_;p.push(v,x,E),p.push(x,M,E)}this.setIndex(p),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},We={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Te={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Si={basic:{uniforms:Xt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Xt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Le(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Xt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Xt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Xt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Le(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Xt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Xt([Te.points,Te.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Xt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Xt([Te.common,Te.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Xt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Xt([Te.sprite,Te.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Xt([Te.common,Te.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Xt([Te.lights,Te.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Si.physical={uniforms:Xt([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Dr={r:0,b:0,g:0};function jd(s,e,t,i,n,r,a){let o=new Le(0),c,l,h=r===!0?0:1,d=null,u=0,p=null;function m(y,f){y.getRGB(Dr,Vh(s)),i.buffers.color.setClear(Dr.r,Dr.g,Dr.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(y,f=1){o.set(y),h=f,m(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,m(o,h)},render:function(y,f){let _=!1,g=f.isScene===!0?f.background:null;g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g===null?m(o,h):g&&g.isColor&&(m(g,1),_=!0);let v=s.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),g&&(g.isCubeTexture||g.mapping===Da)?(l===void 0&&(l=new R(new re(1,1,1),new ji({name:"BackgroundCubeMaterial",uniforms:fs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=at.getTransfer(g.colorSpace)!==ht,d===g&&u===g.version&&p===s.toneMapping||(l.material.needsUpdate=!0,d=g,u=g.version,p=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new R(new Kt(2,2),new ji({name:"BackgroundMaterial",uniforms:fs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=at.getTransfer(g.colorSpace)!==ht,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),d===g&&u===g.version&&p===s.toneMapping||(c.material.needsUpdate=!0,d=g,u=g.version,p=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}}}function $d(s,e,t,i){let n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},c=p(null),l=c,h=!1;function d(M){return i.isWebGL2?s.bindVertexArray(M):r.bindVertexArrayOES(M)}function u(M){return i.isWebGL2?s.deleteVertexArray(M):r.deleteVertexArrayOES(M)}function p(M){let E=[],b=[],T=[];for(let I=0;I<n;I++)E[I]=0,b[I]=0,T[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:b,attributeDivisors:T,object:M,attributes:{},index:null}}function m(){let M=l.newAttributes;for(let E=0,b=M.length;E<b;E++)M[E]=0}function y(M){f(M,0)}function f(M,E){let b=l.newAttributes,T=l.enabledAttributes,I=l.attributeDivisors;b[M]=1,T[M]===0&&(s.enableVertexAttribArray(M),T[M]=1),I[M]!==E&&((i.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](M,E),I[M]=E)}function _(){let M=l.newAttributes,E=l.enabledAttributes;for(let b=0,T=E.length;b<T;b++)E[b]!==M[b]&&(s.disableVertexAttribArray(b),E[b]=0)}function g(M,E,b,T,I,D,V){V===!0?s.vertexAttribIPointer(M,E,b,I,D):s.vertexAttribPointer(M,E,b,T,I,D)}function v(){x(),h=!0,l!==c&&(l=c,d(l.object))}function x(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(M,E,b,T,I){let D=!1;if(a){let V=(function(L,U,H){let X=H.wireframe===!0,oe=o[L.id];oe===void 0&&(oe={},o[L.id]=oe);let $=oe[U.id];$===void 0&&($={},oe[U.id]=$);let O=$[X];return O===void 0&&(O=p(i.isWebGL2?s.createVertexArray():r.createVertexArrayOES()),$[X]=O),O})(T,b,E);l!==V&&(l=V,d(l.object)),D=(function(L,U,H,X){let oe=l.attributes,$=U.attributes,O=0,k=H.getAttributes();for(let G in k)if(k[G].location>=0){let Z=oe[G],_e=$[G];if(_e===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(_e=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(_e=L.instanceColor)),Z===void 0||Z.attribute!==_e||_e&&Z.data!==_e.data)return!0;O++}return l.attributesNum!==O||l.index!==X})(M,T,b,I),D&&(function(L,U,H,X){let oe={},$=U.attributes,O=0,k=H.getAttributes();for(let G in k)if(k[G].location>=0){let Z=$[G];Z===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor));let _e={};_e.attribute=Z,Z&&Z.data&&(_e.data=Z.data),oe[G]=_e,O++}l.attributes=oe,l.attributesNum=O,l.index=X})(M,T,b,I)}else{let V=E.wireframe===!0;l.geometry===T.id&&l.program===b.id&&l.wireframe===V||(l.geometry=T.id,l.program=b.id,l.wireframe=V,D=!0)}I!==null&&t.update(I,s.ELEMENT_ARRAY_BUFFER),(D||h)&&(h=!1,(function(V,L,U,H){if(i.isWebGL2===!1&&(V.isInstancedMesh||H.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();let X=H.attributes,oe=U.getAttributes(),$=L.defaultAttributeValues;for(let O in oe){let k=oe[O];if(k.location>=0){let G=X[O];if(G===void 0&&(O==="instanceMatrix"&&V.instanceMatrix&&(G=V.instanceMatrix),O==="instanceColor"&&V.instanceColor&&(G=V.instanceColor)),G!==void 0){let Z=G.normalized,_e=G.itemSize,w=t.get(G);if(w===void 0)continue;let A=w.buffer,F=w.type,ne=w.bytesPerElement,N=i.isWebGL2===!0&&(F===s.INT||F===s.UNSIGNED_INT||G.gpuType===Ih);if(G.isInterleavedBufferAttribute){let ie=G.data,z=ie.stride,W=G.offset;if(ie.isInstancedInterleavedBuffer){for(let J=0;J<k.locationSize;J++)f(k.location+J,ie.meshPerAttribute);V.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let J=0;J<k.locationSize;J++)y(k.location+J);s.bindBuffer(s.ARRAY_BUFFER,A);for(let J=0;J<k.locationSize;J++)g(k.location+J,_e/k.locationSize,F,Z,z*ne,(W+_e/k.locationSize*J)*ne,N)}else{if(G.isInstancedBufferAttribute){for(let ie=0;ie<k.locationSize;ie++)f(k.location+ie,G.meshPerAttribute);V.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ie=0;ie<k.locationSize;ie++)y(k.location+ie);s.bindBuffer(s.ARRAY_BUFFER,A);for(let ie=0;ie<k.locationSize;ie++)g(k.location+ie,_e/k.locationSize,F,Z,_e*ne,_e/k.locationSize*ie*ne,N)}}else if($!==void 0){let Z=$[O];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(k.location,Z);break;case 3:s.vertexAttrib3fv(k.location,Z);break;case 4:s.vertexAttrib4fv(k.location,Z);break;default:s.vertexAttrib1fv(k.location,Z)}}}}_()})(M,E,b,T),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))},reset:v,resetDefaultState:x,dispose:function(){v();for(let M in o){let E=o[M];for(let b in E){let T=E[b];for(let I in T)u(T[I].object),delete T[I];delete E[b]}delete o[M]}},releaseStatesOfGeometry:function(M){if(o[M.id]===void 0)return;let E=o[M.id];for(let b in E){let T=E[b];for(let I in T)u(T[I].object),delete T[I];delete E[b]}delete o[M.id]},releaseStatesOfProgram:function(M){for(let E in o){let b=o[E];if(b[M.id]===void 0)continue;let T=b[M.id];for(let I in T)u(T[I].object),delete T[I];delete b[M.id]}},initAttributes:m,enableAttribute:y,disableUnusedAttributes:_}}function qd(s,e,t,i){let n=i.isWebGL2,r;this.setMode=function(a){r=a},this.render=function(a,o){s.drawArrays(r,a,o),t.update(o,r,1)},this.renderInstances=function(a,o,c){if(c===0)return;let l,h;if(n)l=s,h="drawArraysInstanced";else if(l=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",l===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");l[h](r,a,o,c),t.update(o,r,c)},this.renderMultiDraw=function(a,o,c){if(c===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<c;h++)this.render(a[h],o[h]);else{l.multiDrawArraysWEBGL(r,a,0,o,0,c);let h=0;for(let d=0;d<c;d++)h+=o[d];t.update(h,r,1)}}}function Yd(s,e,t){let i;function n(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let r=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=n(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=r||e.has("WEBGL_draw_buffers"),l=t.logarithmicDepthBuffer===!0,h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),f=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),g=d>0,v=r||e.has("OES_texture_float");return{isWebGL2:r,drawBuffers:c,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:n,precision:a,logarithmicDepthBuffer:l,maxTextures:h,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:f,maxFragmentUniforms:_,vertexTextures:g,floatFragmentTextures:v,floatVertexTextures:g&&v,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}function Zd(s){let e=this,t=null,i=0,n=!1,r=!1,a=new $t,o=new qe,c={value:null,needsUpdate:!1};function l(h,d,u,p){let m=h!==null?h.length:0,y=null;if(m!==0){if(y=c.value,p!==!0||y===null){let f=u+4*m,_=d.matrixWorldInverse;o.getNormalMatrix(_),(y===null||y.length<f)&&(y=new Float32Array(f));for(let g=0,v=u;g!==m;++g,v+=4)a.copy(h[g]).applyMatrix4(_,o),a.normal.toArray(y,v),y[v+3]=a.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,y}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||n;return n=d,i=h.length,u},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=l(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,m=h.clipIntersection,y=h.clipShadows,f=s.get(h);if(!n||p===null||p.length===0||r&&!y)r?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let _=r?0:i,g=4*_,v=f.clippingState||null;c.value=v,v=l(p,d,g,u);for(let x=0;x!==g;++x)v[x]=t[x];f.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}}}function Jd(s){let e=new WeakMap;function t(n,r){return r===Do?n.mapping=hs:r===Uo&&(n.mapping=ds),n}function i(n){let r=n.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(n){if(n&&n.isTexture){let r=n.mapping;if(r===Do||r===Uo){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new Vo(a.height/2);return o.fromEquirectangularTexture(s,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var ha=class extends $s{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,o=n+t,c=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zc=[.125,.215,.35,.446,.526,.582],Ds=20,yo=new ha,Vc=new Le,vo=null,_o=0,xo=0,En=(1+Math.sqrt(5))/2,es=1/En,Wc=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,En,es),new P(0,En,-es),new P(es,0,En),new P(-es,0,En),new P(En,es,0),new P(-En,es,0)],da=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){vo=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,n,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vo,_o,xo),e.scissorTest=!1,Ur(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hs||e.mapping===ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vo=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Jt,minFilter:Jt,generateMipmaps:!1,type:Ws,format:Ti,colorSpace:Vi,depthBuffer:!1},n=Xc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xc(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,d=a-4+1+zc.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);c.push(p);let m=1/p;u>a-4?m=zc[u-a+4-1]:u===0&&(m=0),l.push(m);let y=1/(p-2),f=-y,_=1+y,g=[f,f,_,f,_,_,f,f,_,_,f,_],v=6,x=6,M=3,E=2,b=1,T=new Float32Array(M*x*v),I=new Float32Array(E*x*v),D=new Float32Array(b*x*v);for(let L=0;L<v;L++){let U=L%3*2/3-1,H=L>2?0:-1,X=[U,H,0,U+2/3,H,0,U+2/3,H+1,0,U,H,0,U+2/3,H+1,0,U,H+1,0];T.set(X,M*x*L),I.set(g,E*x*L);let oe=[L,L,L,L,L,L];D.set(oe,b*x*L)}let V=new st;V.setAttribute("position",new wt(T,M)),V.setAttribute("uv",new wt(I,E)),V.setAttribute("faceIndex",new wt(D,b)),o.push(V),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(r)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(Ds),h=new P(0,1,0);return new ji({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(r,e,t)}return n}_compileMaterial(e){let t=new R(this._lodPlanes[0],e);this._renderer.compile(t,yo)}_sceneToCubeUV(e,t,i,n){let r=new kt(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,h=c.toneMapping;c.getClearColor(Vc),c.toneMapping=sn,c.autoClear=!1;let d=new Ft({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),u=new R(new re,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(Vc),p=!0);for(let y=0;y<6;y++){let f=y%3;f===0?(r.up.set(0,a[y],0),r.lookAt(o[y],0,0)):f===1?(r.up.set(0,0,a[y]),r.lookAt(0,o[y],0)):(r.up.set(0,a[y],0),r.lookAt(0,0,o[y]));let _=this._cubeSize;Ur(n,f*_,y>2?_:0,_,_),c.setRenderTarget(n),p&&c.render(u,r),c.render(e,r)}u.geometry.dispose(),u.material.dispose(),c.toneMapping=h,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===hs||e.mapping===ds;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=$c()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jc());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new R(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let o=this._cubeSize;Ur(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,yo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let n=1;n<this._lodPlanes.length;n++){let r=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=Wc[(n-1)%Wc.length];this._blur(e,n-1,n,r,a)}t.autoClear=i}_blur(e,t,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",r),this._halfBlur(a,e,i,i,n,"longitudinal",r)}_halfBlur(e,t,i,n,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new R(this._lodPlanes[n],l),d=l.uniforms,u=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/39,m=r/p,y=isFinite(r)?1+Math.floor(3*m):Ds;y>Ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let f=[],_=0;for(let x=0;x<Ds;++x){let M=x/m,E=Math.exp(-M*M/2);f.push(E),x===0?_+=E:x<y&&(_+=2*E)}for(let x=0;x<f.length;x++)f[x]=f[x]/_;d.envMap.value=e.texture,d.samples.value=y,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:g}=this;d.dTheta.value=p,d.mipInt.value=g-i;let v=this._sizeLods[n];Ur(t,3*v*(n>g-4?n-g+4:0),4*(this._cubeSize-v),3*v,2*v),c.setRenderTarget(t),c.render(h,yo)}};function Xc(s,e,t){let i=new Wi(s,e,t);return i.texture.mapping=Da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ur(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function jc(){return new ji({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function $c(){return new ji({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Bl(){return`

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
	`}function Kd(s){let e=new WeakMap,t=null;function i(n){let r=n.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(n){if(n&&n.isTexture){let r=n.mapping,a=r===Do||r===Uo,o=r===hs||r===ds;if(a||o){if(n.isRenderTargetTexture&&n.needsPMREMUpdate===!0){n.needsPMREMUpdate=!1;let c=e.get(n);return t===null&&(t=new da(s)),c=a?t.fromEquirectangular(n,c):t.fromCubemap(n,c),e.set(n,c),c.texture}if(e.has(n))return e.get(n).texture;{let c=n.image;if(a&&c&&c.height>0||o&&c&&(function(l){let h=0,d=6;for(let u=0;u<d;u++)l[u]!==void 0&&h++;return h===d})(c)){t===null&&(t=new da(s));let l=a?t.fromEquirectangular(n):t.fromCubemap(n);return e.set(n,l),n.addEventListener("dispose",i),l.texture}return null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Qd(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let n=t(i);return n===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function eu(s,e,t,i){let n={},r=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let d in l.attributes)e.remove(l.attributes[d]);for(let d in l.morphAttributes){let u=l.morphAttributes[d];for(let p=0,m=u.length;p<m;p++)e.remove(u[p])}l.removeEventListener("dispose",a),delete n[l.id];let h=r.get(l);h&&(e.remove(h),r.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,d=c.attributes.position,u=0;if(h!==null){let y=h.array;u=h.version;for(let f=0,_=y.length;f<_;f+=3){let g=y[f+0],v=y[f+1],x=y[f+2];l.push(g,v,v,x,x,g)}}else{if(d===void 0)return;{let y=d.array;u=d.version;for(let f=0,_=y.length/3-1;f<_;f+=3){let g=f+0,v=f+1,x=f+2;l.push(g,v,v,x,x,g)}}}let p=new(Fh(l)?la:oa)(l,1);p.version=u;let m=r.get(c);m&&e.remove(m),r.set(c,p)}return{get:function(c,l){return n[l.id]===!0||(l.addEventListener("dispose",a),n[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let d in l)e.update(l[d],s.ARRAY_BUFFER);let h=c.morphAttributes;for(let d in h){let u=h[d];for(let p=0,m=u.length;p<m;p++)e.update(u[p],s.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let l=r.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return r.get(c)}}}function tu(s,e,t,i){let n=i.isWebGL2,r,a,o;this.setMode=function(c){r=c},this.setIndex=function(c){a=c.type,o=c.bytesPerElement},this.render=function(c,l){s.drawElements(r,l,a,c*o),t.update(l,r,1)},this.renderInstances=function(c,l,h){if(h===0)return;let d,u;if(n)d=s,u="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[u](r,l,a,c*o,h),t.update(l,r,h)},this.renderMultiDraw=function(c,l,h){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<h;u++)this.render(c[u]/o,l[u]);else{d.multiDrawElementsWEBGL(r,l,0,a,c,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];t.update(u,r,1)}}}function iu(s){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case s.TRIANGLES:e.triangles+=n*(t/3);break;case s.LINES:e.lines+=n*(t/2);break;case s.LINE_STRIP:e.lines+=n*(t-1);break;case s.LINE_LOOP:e.lines+=n*t;break;case s.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function nu(s,e){return s[0]-e[0]}function su(s,e){return Math.abs(e[1])-Math.abs(s[1])}function ru(s,e,t){let i={},n=new Float32Array(8),r=new WeakMap,a=new ct,o=[];for(let c=0;c<8;c++)o[c]=[c,0];return{update:function(c,l,h){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=u!==void 0?u.length:0,m=r.get(l);if(m===void 0||m.count!==p){let U=function(){V.dispose(),r.delete(l),l.removeEventListener("dispose",U)};m!==void 0&&m.texture.dispose();let _=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],M=l.morphAttributes.normal||[],E=l.morphAttributes.color||[],b=0;_===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let T=l.attributes.position.count*b,I=1;T>e.maxTextureSize&&(I=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let D=new Float32Array(T*I*4*p),V=new ra(D,T,I,p);V.type=tn,V.needsUpdate=!0;let L=4*b;for(let H=0;H<p;H++){let X=x[H],oe=M[H],$=E[H],O=T*I*4*H;for(let k=0;k<X.count;k++){let G=k*L;_===!0&&(a.fromBufferAttribute(X,k),D[O+G+0]=a.x,D[O+G+1]=a.y,D[O+G+2]=a.z,D[O+G+3]=0),g===!0&&(a.fromBufferAttribute(oe,k),D[O+G+4]=a.x,D[O+G+5]=a.y,D[O+G+6]=a.z,D[O+G+7]=0),v===!0&&(a.fromBufferAttribute($,k),D[O+G+8]=a.x,D[O+G+9]=a.y,D[O+G+10]=a.z,D[O+G+11]=$.itemSize===4?a.w:1)}}m={count:p,texture:V,size:new ge(T,I)},r.set(l,m),l.addEventListener("dispose",U)}let y=0;for(let _=0;_<d.length;_++)y+=d[_];let f=l.morphTargetsRelative?1:1-y;h.getUniforms().setValue(s,"morphTargetBaseInfluence",f),h.getUniforms().setValue(s,"morphTargetInfluences",d),h.getUniforms().setValue(s,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",m.size)}else{let u=d===void 0?0:d.length,p=i[l.id];if(p===void 0||p.length!==u){p=[];for(let g=0;g<u;g++)p[g]=[g,0];i[l.id]=p}for(let g=0;g<u;g++){let v=p[g];v[0]=g,v[1]=d[g]}p.sort(su);for(let g=0;g<8;g++)g<u&&p[g][1]?(o[g][0]=p[g][0],o[g][1]=p[g][1]):(o[g][0]=Number.MAX_SAFE_INTEGER,o[g][1]=0);o.sort(nu);let m=l.morphAttributes.position,y=l.morphAttributes.normal,f=0;for(let g=0;g<8;g++){let v=o[g],x=v[0],M=v[1];x!==Number.MAX_SAFE_INTEGER&&M?(m&&l.getAttribute("morphTarget"+g)!==m[x]&&l.setAttribute("morphTarget"+g,m[x]),y&&l.getAttribute("morphNormal"+g)!==y[x]&&l.setAttribute("morphNormal"+g,y[x]),n[g]=M,f+=M):(m&&l.hasAttribute("morphTarget"+g)===!0&&l.deleteAttribute("morphTarget"+g),y&&l.hasAttribute("morphNormal"+g)===!0&&l.deleteAttribute("morphNormal"+g),n[g]=0)}let _=l.morphTargetsRelative?1:1-f;h.getUniforms().setValue(s,"morphTargetBaseInfluence",_),h.getUniforms().setValue(s,"morphTargetInfluences",n)}}}}function au(s,e,t,i){let n=new WeakMap;function r(a){let o=a.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,c=a.geometry,l=e.get(a,c);if(n.get(l)!==o&&(e.update(l),n.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",r)===!1&&a.addEventListener("dispose",r),n.get(a)!==o&&(t.update(a.instanceMatrix,s.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,s.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return l},dispose:function(){n=new WeakMap}}}var ua=class extends ii{constructor(e,t,i,n,r,a,o,c,l,h){if((h=h!==void 0?h:Rn)!==Rn&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Rn&&(i=en),i===void 0&&h===us&&(i=Tn),super(null,n,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:jt,this.minFilter=c!==void 0?c:jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xh=new ii,jh=new ua(1,1);jh.compareFunction=515;var $h=new ra,qh=new Fo,Yh=new ca,qc=[],Yc=[],Zc=new Float32Array(16),Jc=new Float32Array(9),Kc=new Float32Array(4);function _s(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=qc[n];if(r===void 0&&(r=new Float32Array(n),qc[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function At(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Ct(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Ha(s,e){let t=Yc[e];t===void 0&&(t=new Int32Array(e),Yc[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function ou(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function lu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;s.uniform2fv(this.addr,e),Ct(t,e)}}function cu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;s.uniform3fv(this.addr,e),Ct(t,e)}}function hu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;s.uniform4fv(this.addr,e),Ct(t,e)}}function du(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,i))return;Kc.set(i),s.uniformMatrix2fv(this.addr,!1,Kc),Ct(t,i)}}function uu(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,i))return;Jc.set(i),s.uniformMatrix3fv(this.addr,!1,Jc),Ct(t,i)}}function pu(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,i))return;Zc.set(i),s.uniformMatrix4fv(this.addr,!1,Zc),Ct(t,i)}}function fu(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function mu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;s.uniform2iv(this.addr,e),Ct(t,e)}}function gu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;s.uniform3iv(this.addr,e),Ct(t,e)}}function yu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;s.uniform4iv(this.addr,e),Ct(t,e)}}function vu(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function _u(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;s.uniform2uiv(this.addr,e),Ct(t,e)}}function xu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;s.uniform3uiv(this.addr,e),Ct(t,e)}}function Eu(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;s.uniform4uiv(this.addr,e),Ct(t,e)}}function Mu(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r=this.type===s.SAMPLER_2D_SHADOW?jh:Xh;t.setTexture2D(e||r,n)}function bu(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||qh,n)}function wu(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Yh,n)}function Su(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||$h,n)}function Tu(s,e){s.uniform1fv(this.addr,e)}function Ru(s,e){let t=_s(e,this.size,2);s.uniform2fv(this.addr,t)}function Au(s,e){let t=_s(e,this.size,3);s.uniform3fv(this.addr,t)}function Cu(s,e){let t=_s(e,this.size,4);s.uniform4fv(this.addr,t)}function Pu(s,e){let t=_s(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Lu(s,e){let t=_s(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Iu(s,e){let t=_s(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Du(s,e){s.uniform1iv(this.addr,e)}function Uu(s,e){s.uniform2iv(this.addr,e)}function Hu(s,e){s.uniform3iv(this.addr,e)}function Nu(s,e){s.uniform4iv(this.addr,e)}function Bu(s,e){s.uniform1uiv(this.addr,e)}function Ou(s,e){s.uniform2uiv(this.addr,e)}function ku(s,e){s.uniform3uiv(this.addr,e)}function Gu(s,e){s.uniform4uiv(this.addr,e)}function Fu(s,e,t){let i=this.cache,n=e.length,r=Ha(t,n);At(i,r)||(s.uniform1iv(this.addr,r),Ct(i,r));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||Xh,r[a])}function zu(s,e,t){let i=this.cache,n=e.length,r=Ha(t,n);At(i,r)||(s.uniform1iv(this.addr,r),Ct(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||qh,r[a])}function Vu(s,e,t){let i=this.cache,n=e.length,r=Ha(t,n);At(i,r)||(s.uniform1iv(this.addr,r),Ct(i,r));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||Yh,r[a])}function Wu(s,e,t){let i=this.cache,n=e.length,r=Ha(t,n);At(i,r)||(s.uniform1iv(this.addr,r),Ct(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||$h,r[a])}var Wo=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return ou;case 35664:return lu;case 35665:return cu;case 35666:return hu;case 35674:return du;case 35675:return uu;case 35676:return pu;case 5124:case 35670:return fu;case 35667:case 35671:return mu;case 35668:case 35672:return gu;case 35669:case 35673:return yu;case 5125:return vu;case 36294:return _u;case 36295:return xu;case 36296:return Eu;case 35678:case 36198:case 36298:case 36306:case 35682:return Mu;case 35679:case 36299:case 36307:return bu;case 35680:case 36300:case 36308:case 36293:return wu;case 36289:case 36303:case 36311:case 36292:return Su}})(t.type)}},Xo=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return Tu;case 35664:return Ru;case 35665:return Au;case 35666:return Cu;case 35674:return Pu;case 35675:return Lu;case 35676:return Iu;case 5124:case 35670:return Du;case 35667:case 35671:return Uu;case 35668:case 35672:return Hu;case 35669:case 35673:return Nu;case 5125:return Bu;case 36294:return Ou;case 36295:return ku;case 36296:return Gu;case 35678:case 36198:case 36298:case 36306:case 35682:return Fu;case 35679:case 36299:case 36307:return zu;case 35680:case 36300:case 36308:case 36293:return Vu;case 36289:case 36303:case 36311:case 36292:return Wu}})(t.type)}},jo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(e,t[o.id],i)}}},Eo=/(\w+)(\])?(\[|\.)?/g;function Qc(s,e){s.seq.push(e),s.map[e.id]=e}function Xu(s,e,t){let i=s.name,n=i.length;for(Eo.lastIndex=0;;){let r=Eo.exec(i),a=Eo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===n){Qc(t,l===void 0?new Wo(o,s,e):new Xo(o,s,e));break}{let h=t.map[o];h===void 0&&(h=new jo(o),Qc(t,h)),t=h}}}var cs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=e.getActiveUniform(t,n);Xu(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function eh(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var ju=37297,$u=0;function th(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),n=s.getShaderInfoLog(e).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,c){let l=o.split(`
`),h=[],d=Math.max(c-6,0),u=Math.min(c+6,l.length);for(let p=d;p<u;p++){let m=p+1;h.push(`${m===c?">":" "} ${m}: ${l[p]}`)}return h.join(`
`)})(s.getShaderSource(e),a)}return n}function qu(s,e){let t=(function(i){let n=at.getPrimaries(at.workingColorSpace),r=at.getPrimaries(i),a;switch(n===r?a="":n===Qr&&r===Kr?a="LinearDisplayP3ToLinearSRGB":n===Kr&&r===Qr&&(a="LinearSRGBToLinearDisplayP3"),i){case Vi:case Ua:return[a,"LinearTransferOETF"];case _t:case Nl:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[a,"LinearTransferOETF"]}})(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Yu(s,e){let t;switch(e){case Ed:t="Linear";break;case Md:t="Reinhard";break;case bd:t="OptimizedCineon";break;case Ul:t="ACESFilmic";break;case Sd:t="AgX";break;case wd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ts(s){return s!==""}function ih(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zu=/^[ \t]*#include +<([\w\d./]+)>/gm;function $o(s){return s.replace(Zu,Ku)}var Ju=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Ku(s,e){let t=We[e];if(t===void 0){let i=Ju.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return $o(t)}var Qu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sh(s){return s.replace(Qu,ep)}function ep(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function rh(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function tp(s,e,t,i){let n=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(L){let U="SHADOWMAP_TYPE_BASIC";return L.shadowMapType===Ch?U="SHADOWMAP_TYPE_PCF":L.shadowMapType===Il?U="SHADOWMAP_TYPE_PCF_SOFT":L.shadowMapType===Fi&&(U="SHADOWMAP_TYPE_VSM"),U})(t),l=(function(L){let U="ENVMAP_TYPE_CUBE";if(L.envMap)switch(L.envMapMode){case hs:case ds:U="ENVMAP_TYPE_CUBE";break;case Da:U="ENVMAP_TYPE_CUBE_UV"}return U})(t),h=(function(L){let U="ENVMAP_MODE_REFLECTION";return L.envMap&&L.envMapMode===ds&&(U="ENVMAP_MODE_REFRACTION"),U})(t),d=(function(L){let U="ENVMAP_BLENDING_NONE";if(L.envMap)switch(L.combine){case Ph:U="ENVMAP_BLENDING_MULTIPLY";break;case _d:U="ENVMAP_BLENDING_MIX";break;case xd:U="ENVMAP_BLENDING_ADD"}return U})(t),u=(function(L){let U=L.envMapCubeUVHeight;if(U===null)return null;let H=Math.log2(U)-2,X=1/U;return{texelWidth:1/(3*Math.max(Math.pow(2,H),112)),texelHeight:X,maxMip:H}})(t),p=t.isWebGL2?"":(function(L){return[L.extensionDerivatives||L.envMapCubeUVHeight||L.bumpMap||L.normalMapTangentSpace||L.clearcoatNormalMap||L.flatShading||L.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(L.extensionFragDepth||L.logarithmicDepthBuffer)&&L.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",L.extensionDrawBuffers&&L.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(L.extensionShaderTextureLOD||L.envMap||L.transmission)&&L.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ts).join(`
`)})(t),m=(function(L){return[L.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ts).join(`
`)})(t),y=(function(L){let U=[];for(let H in L){let X=L[H];X!==!1&&U.push("#define "+H+" "+X)}return U.join(`
`)})(r),f=n.createProgram(),_,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(ts).join(`
`),_.length>0&&(_+=`
`),g=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(ts).join(`
`),g.length>0&&(g+=`
`)):(_=[rh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ts).join(`
`),g=[p,rh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==sn?"#define TONE_MAPPING":"",t.toneMapping!==sn?We.tonemapping_pars_fragment:"",t.toneMapping!==sn?Yu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,qu("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ts).join(`
`)),a=$o(a),a=ih(a,t),a=nh(a,t),o=$o(o),o=ih(o,t),o=nh(o,t),a=sh(a),o=sh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,_=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=v+_+a,M=v+g+o,E=eh(n,n.VERTEX_SHADER,x),b=eh(n,n.FRAGMENT_SHADER,M);function T(L){if(s.debug.checkShaderErrors){let U=n.getProgramInfoLog(f).trim(),H=n.getShaderInfoLog(E).trim(),X=n.getShaderInfoLog(b).trim(),oe=!0,$=!0;if(n.getProgramParameter(f,n.LINK_STATUS)===!1)if(oe=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,f,E,b);else{let O=th(n,E,"vertex"),k=th(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(f,n.VALIDATE_STATUS)+`

Program Info Log: `+U+`
`+O+`
`+k)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):H!==""&&X!==""||($=!1);$&&(L.diagnostics={runnable:oe,programLog:U,vertexShader:{log:H,prefix:_},fragmentShader:{log:X,prefix:g}})}n.deleteShader(E),n.deleteShader(b),I=new cs(n,f),D=(function(U,H){let X={},oe=U.getProgramParameter(H,U.ACTIVE_ATTRIBUTES);for(let $=0;$<oe;$++){let O=U.getActiveAttrib(H,$),k=O.name,G=1;O.type===U.FLOAT_MAT2&&(G=2),O.type===U.FLOAT_MAT3&&(G=3),O.type===U.FLOAT_MAT4&&(G=4),X[k]={type:O.type,location:U.getAttribLocation(H,k),locationSize:G}}return X})(n,f)}let I,D;n.attachShader(f,E),n.attachShader(f,b),t.index0AttributeName!==void 0?n.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(f,0,"position"),n.linkProgram(f),this.getUniforms=function(){return I===void 0&&T(this),I},this.getAttributes=function(){return D===void 0&&T(this),D};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=n.getProgramParameter(f,ju)),V},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$u++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=E,this.fragmentShader=b,this}var ip=0,qo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Yo(e),t.set(e,i)),i}},Yo=class{constructor(e){this.id=ip++,this.code=e,this.usedTimes=0}};function np(s,e,t,i,n,r,a){let o=new js,c=new qo,l=[],h=n.isWebGL2,d=n.logarithmicDepthBuffer,u=n.vertexTextures,p=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(f){return f===0?"uv":`uv${f}`}return{getParameters:function(f,_,g,v,x){let M=v.fog,E=x.geometry,b=f.isMeshStandardMaterial?v.environment:null,T=(f.isMeshStandardMaterial?t:e).get(f.envMap||b),I=T&&T.mapping===Da?T.image.height:null,D=m[f.type];f.precision!==null&&(p=n.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let V=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,L=V!==void 0?V.length:0,U,H,X,oe,$=0;if(E.morphAttributes.position!==void 0&&($=1),E.morphAttributes.normal!==void 0&&($=2),E.morphAttributes.color!==void 0&&($=3),D){let lt=Si[D];U=lt.vertexShader,H=lt.fragmentShader}else U=f.vertexShader,H=f.fragmentShader,c.update(f),X=c.getVertexShaderID(f),oe=c.getFragmentShaderID(f);let O=s.getRenderTarget(),k=x.isInstancedMesh===!0,G=x.isBatchedMesh===!0,Z=!!f.map,_e=!!f.matcap,w=!!T,A=!!f.aoMap,F=!!f.lightMap,ne=!!f.bumpMap,N=!!f.normalMap,ie=!!f.displacementMap,z=!!f.emissiveMap,W=!!f.metalnessMap,J=!!f.roughnessMap,ce=f.anisotropy>0,ee=f.clearcoat>0,S=f.iridescence>0,ae=f.sheen>0,Y=f.transmission>0,te=ce&&!!f.anisotropyMap,ye=ee&&!!f.clearcoatMap,we=ee&&!!f.clearcoatNormalMap,be=ee&&!!f.clearcoatRoughnessMap,Ie=S&&!!f.iridescenceMap,Be=S&&!!f.iridescenceThicknessMap,Pe=ae&&!!f.sheenColorMap,q=ae&&!!f.sheenRoughnessMap,ve=!!f.specularMap,Re=!!f.specularColorMap,ue=!!f.specularIntensityMap,xe=Y&&!!f.transmissionMap,Me=Y&&!!f.thicknessMap,ot=!!f.gradientMap,it=!!f.alphaMap,B=f.alphaTest>0,Ee=!!f.alphaHash,He=!!f.extensions,ze=!!E.attributes.uv1,K=!!E.attributes.uv2,nt=!!E.attributes.uv3,et=sn;return f.toneMapped&&(O!==null&&O.isXRRenderTarget!==!0||(et=s.toneMapping)),{isWebGL2:h,shaderID:D,shaderType:f.type,shaderName:f.name,vertexShader:U,fragmentShader:H,defines:f.defines,customVertexShaderID:X,customFragmentShaderID:oe,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:G,instancing:k,instancingColor:k&&x.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:O===null?s.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Vi,map:Z,matcap:_e,envMap:w,envMapMode:w&&T.mapping,envMapCubeUVHeight:I,aoMap:A,lightMap:F,bumpMap:ne,normalMap:N,displacementMap:u&&ie,emissiveMap:z,normalMapObjectSpace:N&&f.normalMapType===1,normalMapTangentSpace:N&&f.normalMapType===0,metalnessMap:W,roughnessMap:J,anisotropy:ce,anisotropyMap:te,clearcoat:ee,clearcoatMap:ye,clearcoatNormalMap:we,clearcoatRoughnessMap:be,iridescence:S,iridescenceMap:Ie,iridescenceThicknessMap:Be,sheen:ae,sheenColorMap:Pe,sheenRoughnessMap:q,specularMap:ve,specularColorMap:Re,specularIntensityMap:ue,transmission:Y,transmissionMap:xe,thicknessMap:Me,gradientMap:ot,opaque:f.transparent===!1&&f.blending===1,alphaMap:it,alphaTest:B,alphaHash:Ee,combine:f.combine,mapUv:Z&&y(f.map.channel),aoMapUv:A&&y(f.aoMap.channel),lightMapUv:F&&y(f.lightMap.channel),bumpMapUv:ne&&y(f.bumpMap.channel),normalMapUv:N&&y(f.normalMap.channel),displacementMapUv:ie&&y(f.displacementMap.channel),emissiveMapUv:z&&y(f.emissiveMap.channel),metalnessMapUv:W&&y(f.metalnessMap.channel),roughnessMapUv:J&&y(f.roughnessMap.channel),anisotropyMapUv:te&&y(f.anisotropyMap.channel),clearcoatMapUv:ye&&y(f.clearcoatMap.channel),clearcoatNormalMapUv:we&&y(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&y(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&y(f.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&y(f.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&y(f.sheenColorMap.channel),sheenRoughnessMapUv:q&&y(f.sheenRoughnessMap.channel),specularMapUv:ve&&y(f.specularMap.channel),specularColorMapUv:Re&&y(f.specularColorMap.channel),specularIntensityMapUv:ue&&y(f.specularIntensityMap.channel),transmissionMapUv:xe&&y(f.transmissionMap.channel),thicknessMapUv:Me&&y(f.thicknessMap.channel),alphaMapUv:it&&y(f.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(N||ce),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,vertexUv1s:ze,vertexUv2s:K,vertexUv3s:nt,pointsUvs:x.isPoints===!0&&!!E.attributes.uv&&(Z||it),fog:!!M,useFog:f.fog===!0,fogExp2:M&&M.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:x.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:$,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:s.shadowMap.enabled&&g.length>0,shadowMapType:s.shadowMap.type,toneMapping:et,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Z&&f.map.isVideoTexture===!0&&at.getTransfer(f.map.colorSpace)===ht,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===Gt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionDerivatives:He&&f.extensions.derivatives===!0,extensionFragDepth:He&&f.extensions.fragDepth===!0,extensionDrawBuffers:He&&f.extensions.drawBuffers===!0,extensionShaderTextureLOD:He&&f.extensions.shaderTextureLOD===!0,extensionClipCullDistance:He&&f.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()}},getProgramCacheKey:function(f){let _=[];if(f.shaderID?_.push(f.shaderID):(_.push(f.customVertexShaderID),_.push(f.customFragmentShaderID)),f.defines!==void 0)for(let g in f.defines)_.push(g),_.push(f.defines[g]);return f.isRawShaderMaterial===!1&&((function(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapCubeUVHeight),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.morphAttributeCount),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbes),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)})(_,f),(function(g,v){o.disableAll(),v.isWebGL2&&o.enable(0),v.supportsVertexTextures&&o.enable(1),v.instancing&&o.enable(2),v.instancingColor&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.skinning&&o.enable(4),v.morphTargets&&o.enable(5),v.morphNormals&&o.enable(6),v.morphColors&&o.enable(7),v.premultipliedAlpha&&o.enable(8),v.shadowMapEnabled&&o.enable(9),v.useLegacyLights&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),g.push(o.mask)})(_,f),_.push(s.outputColorSpace)),_.push(f.customProgramCacheKey),_.join()},getUniforms:function(f){let _=m[f.type],g;if(_){let v=Si[_];g=zd.clone(v.uniforms)}else g=f.uniforms;return g},acquireProgram:function(f,_){let g;for(let v=0,x=l.length;v<x;v++){let M=l[v];if(M.cacheKey===_){g=M,++g.usedTimes;break}}return g===void 0&&(g=new tp(s,_,f,r),l.push(g)),g},releaseProgram:function(f){if(--f.usedTimes==0){let _=l.indexOf(f);l[_]=l[l.length-1],l.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:l,dispose:function(){c.dispose()}}}function sp(){let s=new WeakMap;return{get:function(e){let t=s.get(e);return t===void 0&&(t={},s.set(e,t)),t},remove:function(e){s.delete(e)},update:function(e,t,i){s.get(e)[t]=i},dispose:function(){s=new WeakMap}}}function rp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function ah(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function oh(){let s=[],e=0,t=[],i=[],n=[];function r(a,o,c,l,h,d){let u=s[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:d},s[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=c,u.groupOrder=l,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,c,l,h,d){let u=r(a,o,c,l,h,d);c.transmission>0?i.push(u):c.transparent===!0?n.push(u):t.push(u)},unshift:function(a,o,c,l,h,d){let u=r(a,o,c,l,h,d);c.transmission>0?i.unshift(u):c.transparent===!0?n.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=s.length;a<o;a++){let c=s[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||rp),i.length>1&&i.sort(o||ah),n.length>1&&n.sort(o||ah)}}}function ap(){let s=new WeakMap;return{get:function(e,t){let i=s.get(e),n;return i===void 0?(n=new oh,s.set(e,[n])):t>=i.length?(n=new oh,i.push(n)):n=i[t],n},dispose:function(){s=new WeakMap}}}function op(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Le};break;case"SpotLight":t={position:new P,direction:new P,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new P,halfWidth:new P,halfHeight:new P}}return s[e.id]=t,t}}}var lp=0;function cp(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function hp(s,e){let t=new op,i=(function(){let c={};return{get:function(l){if(c[l.id]!==void 0)return c[l.id];let h;switch(l.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3}}return c[l.id]=h,h}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let r=new P,a=new $e,o=new $e;return{setup:function(c,l){let h=0,d=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let p=0,m=0,y=0,f=0,_=0,g=0,v=0,x=0,M=0,E=0,b=0;c.sort(cp);let T=l===!0?Math.PI:1;for(let D=0,V=c.length;D<V;D++){let L=c[D],U=L.color,H=L.intensity,X=L.distance,oe=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=U.r*H*T,d+=U.g*H*T,u+=U.b*H*T;else if(L.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(L.sh.coefficients[$],H);b++}else if(L.isDirectionalLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity*T),L.castShadow){let O=L.shadow,k=i.get(L);k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=oe,n.directionalShadowMatrix[p]=L.shadow.matrix,g++}n.directional[p]=$,p++}else if(L.isSpotLight){let $=t.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(U).multiplyScalar(H*T),$.distance=X,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[y]=$;let O=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,O.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[y]=O.matrix,L.castShadow){let k=i.get(L);k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.spotShadow[y]=k,n.spotShadowMap[y]=oe,x++}y++}else if(L.isRectAreaLight){let $=t.get(L);$.color.copy(U).multiplyScalar(H),$.halfWidth.set(.5*L.width,0,0),$.halfHeight.set(0,.5*L.height,0),n.rectArea[f]=$,f++}else if(L.isPointLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity*T),$.distance=L.distance,$.decay=L.decay,L.castShadow){let O=L.shadow,k=i.get(L);k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,k.shadowCameraNear=O.camera.near,k.shadowCameraFar=O.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=oe,n.pointShadowMatrix[m]=L.shadow.matrix,v++}n.point[m]=$,m++}else if(L.isHemisphereLight){let $=t.get(L);$.skyColor.copy(L.color).multiplyScalar(H*T),$.groundColor.copy(L.groundColor).multiplyScalar(H*T),n.hemi[_]=$,_++}}f>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let I=n.hash;I.directionalLength===p&&I.pointLength===m&&I.spotLength===y&&I.rectAreaLength===f&&I.hemiLength===_&&I.numDirectionalShadows===g&&I.numPointShadows===v&&I.numSpotShadows===x&&I.numSpotMaps===M&&I.numLightProbes===b||(n.directional.length=p,n.spot.length=y,n.rectArea.length=f,n.point.length=m,n.hemi.length=_,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=b,I.directionalLength=p,I.pointLength=m,I.spotLength=y,I.rectAreaLength=f,I.hemiLength=_,I.numDirectionalShadows=g,I.numPointShadows=v,I.numSpotShadows=x,I.numSpotMaps=M,I.numLightProbes=b,n.version=lp++)},setupView:function(c,l){let h=0,d=0,u=0,p=0,m=0,y=l.matrixWorldInverse;for(let f=0,_=c.length;f<_;f++){let g=c[f];if(g.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(y),h++}else if(g.isSpotLight){let v=n.spot[u];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(y),v.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(y),u++}else if(g.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(y),o.identity(),a.copy(g.matrixWorld),a.premultiply(y),o.extractRotation(a),v.halfWidth.set(.5*g.width,0,0),v.halfHeight.set(0,.5*g.height,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(g.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(y),d++}else if(g.isHemisphereLight){let v=n.hemi[m];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(y),m++}}},state:n}}function lh(s,e){let t=new hp(s,e),i=[],n=[];return{init:function(){i.length=0,n.length=0},state:{lightsArray:i,shadowsArray:n,lights:t},setupLights:function(r){t.setup(i,r)},setupLightsView:function(r){t.setupView(i,r)},pushLight:function(r){i.push(r)},pushShadow:function(r){n.push(r)}}}function dp(s,e){let t=new WeakMap;return{get:function(i,n=0){let r=t.get(i),a;return r===void 0?(a=new lh(s,e),t.set(i,[a])):n>=r.length?(a=new lh(s,e),r.push(a)):a=r[n],a},dispose:function(){t=new WeakMap}}}var Zo=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jo=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function up(s,e,t){let i=new ms,n=new ge,r=new ge,a=new ct,o=new Zo({depthPacking:3201}),c=new Jo,l={},h=t.maxTextureSize,d={[an]:Gt,[Gt]:an,2:2},u=new ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new st;m.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new R(m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ch;let _=this.type;function g(E,b){let T=e.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Wi(n.x,n.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(b,null,T,u,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(b,null,T,p,y,null)}function v(E,b,T,I){let D=null,V=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(V!==void 0)D=V;else if(D=T.isPointLight===!0?c:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let L=D.uuid,U=b.uuid,H=l[L];H===void 0&&(H={},l[L]=H);let X=H[U];X===void 0&&(X=D.clone(),H[U]=X,b.addEventListener("dispose",M)),D=X}return D.visible=b.visible,D.wireframe=b.wireframe,D.side=I===Fi?b.shadowSide!==null?b.shadowSide:b.side:b.shadowSide!==null?b.shadowSide:d[b.side],D.alphaMap=b.alphaMap,D.alphaTest=b.alphaTest,D.map=b.map,D.clipShadows=b.clipShadows,D.clippingPlanes=b.clippingPlanes,D.clipIntersection=b.clipIntersection,D.displacementMap=b.displacementMap,D.displacementScale=b.displacementScale,D.displacementBias=b.displacementBias,D.wireframeLinewidth=b.wireframeLinewidth,D.linewidth=b.linewidth,T.isPointLight===!0&&D.isMeshDistanceMaterial===!0&&(s.properties.get(D).light=T),D}function x(E,b,T,I,D){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Fi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let L=e.update(E),U=E.material;if(Array.isArray(U)){let H=L.groups;for(let X=0,oe=H.length;X<oe;X++){let $=H[X],O=U[$.materialIndex];if(O&&O.visible){let k=v(E,O,I,D);E.onBeforeShadow(s,E,b,T,L,k,$),s.renderBufferDirect(T,null,L,k,E,$),E.onAfterShadow(s,E,b,T,L,k,$)}}}else if(U.visible){let H=v(E,U,I,D);E.onBeforeShadow(s,E,b,T,L,H,null),s.renderBufferDirect(T,null,L,H,E,null),E.onAfterShadow(s,E,b,T,L,H,null)}}let V=E.children;for(let L=0,U=V.length;L<U;L++)x(V[L],b,T,I,D)}function M(E){E.target.removeEventListener("dispose",M);for(let b in l){let T=l[b],I=E.target.uuid;I in T&&(T[I].dispose(),delete T[I])}}this.render=function(E,b,T){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;let I=s.getRenderTarget(),D=s.getActiveCubeFace(),V=s.getActiveMipmapLevel(),L=s.state;L.setBlending(0),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=_!==Fi&&this.type===Fi,H=_===Fi&&this.type!==Fi;for(let X=0,oe=E.length;X<oe;X++){let $=E[X],O=$.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);let k=O.getFrameExtents();if(n.multiply(k),r.copy(O.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/k.x),n.x=r.x*k.x,O.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/k.y),n.y=r.y*k.y,O.mapSize.y=r.y)),O.map===null||U===!0||H===!0){let Z=this.type!==Fi?{minFilter:jt,magFilter:jt}:{};O.map!==null&&O.map.dispose(),O.map=new Wi(n.x,n.y,Z),O.map.texture.name=$.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();let G=O.getViewportCount();for(let Z=0;Z<G;Z++){let _e=O.getViewport(Z);a.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),L.viewport(a),O.updateMatrices($,Z),i=O.getFrustum(),x(b,T,O.camera,$,this.type)}O.isPointLightShadow!==!0&&this.type===Fi&&g(O,T),O.needsUpdate=!1}_=this.type,f.needsUpdate=!1,s.setRenderTarget(I,D,V)}}function pp(s,e,t){let i=t.isWebGL2,n=new function(){let S=!1,ae=new ct,Y=null,te=new ct(0,0,0,0);return{setMask:function(ye){Y===ye||S||(s.colorMask(ye,ye,ye,ye),Y=ye)},setLocked:function(ye){S=ye},setClear:function(ye,we,be,Ie,Be){Be===!0&&(ye*=Ie,we*=Ie,be*=Ie),ae.set(ye,we,be,Ie),te.equals(ae)===!1&&(s.clearColor(ye,we,be,Ie),te.copy(ae))},reset:function(){S=!1,Y=null,te.set(-1,0,0,0)}}},r=new function(){let S=!1,ae=null,Y=null,te=null;return{setTest:function(ye){ye?ne(s.DEPTH_TEST):N(s.DEPTH_TEST)},setMask:function(ye){ae===ye||S||(s.depthMask(ye),ae=ye)},setFunc:function(ye){if(Y!==ye){switch(ye){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:default:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL)}Y=ye}},setLocked:function(ye){S=ye},setClear:function(ye){te!==ye&&(s.clearDepth(ye),te=ye)},reset:function(){S=!1,ae=null,Y=null,te=null}}},a=new function(){let S=!1,ae=null,Y=null,te=null,ye=null,we=null,be=null,Ie=null,Be=null;return{setTest:function(Pe){S||(Pe?ne(s.STENCIL_TEST):N(s.STENCIL_TEST))},setMask:function(Pe){ae===Pe||S||(s.stencilMask(Pe),ae=Pe)},setFunc:function(Pe,q,ve){Y===Pe&&te===q&&ye===ve||(s.stencilFunc(Pe,q,ve),Y=Pe,te=q,ye=ve)},setOp:function(Pe,q,ve){we===Pe&&be===q&&Ie===ve||(s.stencilOp(Pe,q,ve),we=Pe,be=q,Ie=ve)},setLocked:function(Pe){S=Pe},setClear:function(Pe){Be!==Pe&&(s.clearStencil(Pe),Be=Pe)},reset:function(){S=!1,ae=null,Y=null,te=null,ye=null,we=null,be=null,Ie=null,Be=null}}},o=new WeakMap,c=new WeakMap,l={},h={},d=new WeakMap,u=[],p=null,m=!1,y=null,f=null,_=null,g=null,v=null,x=null,M=null,E=new Le(0,0,0),b=0,T=!1,I=null,D=null,V=null,L=null,U=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,oe=0,$=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec($)[1]),X=oe>=1):$.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),X=oe>=2);let O=null,k={},G=s.getParameter(s.SCISSOR_BOX),Z=s.getParameter(s.VIEWPORT),_e=new ct().fromArray(G),w=new ct().fromArray(Z);function A(S,ae,Y,te){let ye=new Uint8Array(4),we=s.createTexture();s.bindTexture(S,we),s.texParameteri(S,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(S,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let be=0;be<Y;be++)!i||S!==s.TEXTURE_3D&&S!==s.TEXTURE_2D_ARRAY?s.texImage2D(ae+be,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ye):s.texImage3D(ae,0,s.RGBA,1,1,te,0,s.RGBA,s.UNSIGNED_BYTE,ye);return we}let F={};function ne(S){l[S]!==!0&&(s.enable(S),l[S]=!0)}function N(S){l[S]!==!1&&(s.disable(S),l[S]=!1)}F[s.TEXTURE_2D]=A(s.TEXTURE_2D,s.TEXTURE_2D,1),F[s.TEXTURE_CUBE_MAP]=A(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(F[s.TEXTURE_2D_ARRAY]=A(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),F[s.TEXTURE_3D]=A(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),n.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ne(s.DEPTH_TEST),r.setFunc(3),J(!1),ce(1),ne(s.CULL_FACE),W(0);let ie={[Mn]:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};if(i)ie[103]=s.MIN,ie[104]=s.MAX;else{let S=e.get("EXT_blend_minmax");S!==null&&(ie[103]=S.MIN_EXT,ie[104]=S.MAX_EXT)}let z={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,[Lo]:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,[Io]:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function W(S,ae,Y,te,ye,we,be,Ie,Be,Pe){if(S!==0){if(m===!1&&(ne(s.BLEND),m=!0),S===5)ye=ye||ae,we=we||Y,be=be||te,ae===f&&ye===v||(s.blendEquationSeparate(ie[ae],ie[ye]),f=ae,v=ye),Y===_&&te===g&&we===x&&be===M||(s.blendFuncSeparate(z[Y],z[te],z[we],z[be]),_=Y,g=te,x=we,M=be),Ie.equals(E)!==!1&&Be===b||(s.blendColor(Ie.r,Ie.g,Ie.b,Be),E.copy(Ie),b=Be),y=S,T=!1;else if(S!==y||Pe!==T){if(f===Mn&&v===Mn||(s.blendEquation(s.FUNC_ADD),f=Mn,v=Mn),Pe)switch(S){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}_=null,g=null,x=null,M=null,E.set(0,0,0),b=0,y=S,T=Pe}}else m===!0&&(N(s.BLEND),m=!1)}function J(S){I!==S&&(S?s.frontFace(s.CW):s.frontFace(s.CCW),I=S)}function ce(S){S!==0?(ne(s.CULL_FACE),S!==D&&(S===1?s.cullFace(s.BACK):S===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):N(s.CULL_FACE),D=S}function ee(S,ae,Y){S?(ne(s.POLYGON_OFFSET_FILL),L===ae&&U===Y||(s.polygonOffset(ae,Y),L=ae,U=Y)):N(s.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:a},enable:ne,disable:N,bindFramebuffer:function(S,ae){return h[S]!==ae&&(s.bindFramebuffer(S,ae),h[S]=ae,i&&(S===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ae),S===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ae)),!0)},drawBuffers:function(S,ae){let Y=u,te=!1;if(S)if(Y=d.get(ae),Y===void 0&&(Y=[],d.set(ae,Y)),S.isWebGLMultipleRenderTargets){let ye=S.texture;if(Y.length!==ye.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let we=0,be=ye.length;we<be;we++)Y[we]=s.COLOR_ATTACHMENT0+we;Y.length=ye.length,te=!0}}else Y[0]!==s.COLOR_ATTACHMENT0&&(Y[0]=s.COLOR_ATTACHMENT0,te=!0);else Y[0]!==s.BACK&&(Y[0]=s.BACK,te=!0);te&&(t.isWebGL2?s.drawBuffers(Y):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Y))},useProgram:function(S){return p!==S&&(s.useProgram(S),p=S,!0)},setBlending:W,setMaterial:function(S,ae){S.side===2?N(s.CULL_FACE):ne(s.CULL_FACE);let Y=S.side===Gt;ae&&(Y=!Y),J(Y),S.blending===1&&S.transparent===!1?W(0):W(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),r.setFunc(S.depthFunc),r.setTest(S.depthTest),r.setMask(S.depthWrite),n.setMask(S.colorWrite);let te=S.stencilWrite;a.setTest(te),te&&(a.setMask(S.stencilWriteMask),a.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),a.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),ee(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?ne(s.SAMPLE_ALPHA_TO_COVERAGE):N(s.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:J,setCullFace:ce,setLineWidth:function(S){S!==V&&(X&&s.lineWidth(S),V=S)},setPolygonOffset:ee,setScissorTest:function(S){S?ne(s.SCISSOR_TEST):N(s.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=s.TEXTURE0+H-1),O!==S&&(s.activeTexture(S),O=S)},bindTexture:function(S,ae,Y){Y===void 0&&(Y=O===null?s.TEXTURE0+H-1:O);let te=k[Y];te===void 0&&(te={type:void 0,texture:void 0},k[Y]=te),te.type===S&&te.texture===ae||(O!==Y&&(s.activeTexture(Y),O=Y),s.bindTexture(S,ae||F[S]),te.type=S,te.texture=ae)},unbindTexture:function(){let S=k[O];S!==void 0&&S.type!==void 0&&(s.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{s.compressedTexImage2D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{s.compressedTexImage3D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{s.texImage2D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{s.texImage3D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,ae){let Y=c.get(ae);Y===void 0&&(Y=new WeakMap,c.set(ae,Y));let te=Y.get(S);te===void 0&&(te=s.getUniformBlockIndex(ae,S.name),Y.set(S,te))},uniformBlockBinding:function(S,ae){let Y=c.get(ae).get(S);o.get(ae)!==Y&&(s.uniformBlockBinding(ae,Y,S.__bindingPointIndex),o.set(ae,Y))},texStorage2D:function(){try{s.texStorage2D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{s.texStorage3D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{s.texSubImage2D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{s.texSubImage3D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){_e.equals(S)===!1&&(s.scissor(S.x,S.y,S.z,S.w),_e.copy(S))},viewport:function(S){w.equals(S)===!1&&(s.viewport(S.x,S.y,S.z,S.w),w.copy(S))},reset:function(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),i===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),l={},O=null,k={},h={},d=new WeakMap,u=[],p=null,m=!1,y=null,f=null,_=null,g=null,v=null,x=null,M=null,E=new Le(0,0,0),b=0,T=!1,I=null,D=null,V=null,L=null,U=null,_e.set(0,0,s.canvas.width,s.canvas.height),w.set(0,0,s.canvas.width,s.canvas.height),n.reset(),r.reset(),a.reset()}}}function fp(s,e,t,i,n,r,a){let o=n.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,A){return p?new OffscreenCanvas(w,A):ia("canvas")}function y(w,A,F,ne){let N=1;if((w.width>ne||w.height>ne)&&(N=ne/Math.max(w.width,w.height)),N<1||A===!0){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let ie=A?ta:Math.floor,z=ie(N*w.width),W=ie(N*w.height);d===void 0&&(d=m(z,W));let J=F?m(z,W):d;return J.width=z,J.height=W,J.getContext("2d").drawImage(w,0,0,z,W),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+z+"x"+W+")."),J}return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w}return w}function f(w){return ko(w.width)&&ko(w.height)}function _(w,A){return w.generateMipmaps&&A&&w.minFilter!==jt&&w.minFilter!==Jt}function g(w){s.generateMipmap(w)}function v(w,A,F,ne,N=!1){if(o===!1)return A;if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ie=A;if(A===s.RED&&(F===s.FLOAT&&(ie=s.R32F),F===s.HALF_FLOAT&&(ie=s.R16F),F===s.UNSIGNED_BYTE&&(ie=s.R8)),A===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(ie=s.R8UI),F===s.UNSIGNED_SHORT&&(ie=s.R16UI),F===s.UNSIGNED_INT&&(ie=s.R32UI),F===s.BYTE&&(ie=s.R8I),F===s.SHORT&&(ie=s.R16I),F===s.INT&&(ie=s.R32I)),A===s.RG&&(F===s.FLOAT&&(ie=s.RG32F),F===s.HALF_FLOAT&&(ie=s.RG16F),F===s.UNSIGNED_BYTE&&(ie=s.RG8)),A===s.RGBA){let z=N?Jr:at.getTransfer(ne);F===s.FLOAT&&(ie=s.RGBA32F),F===s.HALF_FLOAT&&(ie=s.RGBA16F),F===s.UNSIGNED_BYTE&&(ie=z===ht?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(ie=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(ie=s.RGB5_A1)}return ie!==s.R16F&&ie!==s.R32F&&ie!==s.RG16F&&ie!==s.RG32F&&ie!==s.RGBA16F&&ie!==s.RGBA32F||e.get("EXT_color_buffer_float"),ie}function x(w,A,F){return _(w,F)===!0||w.isFramebufferTexture&&w.minFilter!==jt&&w.minFilter!==Jt?Math.log2(Math.max(A.width,A.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?A.mipmaps.length:1}function M(w){return w===jt||w===Yl||w===ja?s.NEAREST:s.LINEAR}function E(w){let A=w.target;A.removeEventListener("dispose",E),(function(F){let ne=i.get(F);if(ne.__webglInit===void 0)return;let N=F.source,ie=u.get(N);if(ie){let z=ie[ne.__cacheKey];z.usedTimes--,z.usedTimes===0&&T(F),Object.keys(ie).length===0&&u.delete(N)}i.remove(F)})(A),A.isVideoTexture&&h.delete(A)}function b(w){let A=w.target;A.removeEventListener("dispose",b),(function(F){let ne=F.texture,N=i.get(F),ie=i.get(ne);if(ie.__webglTexture!==void 0&&(s.deleteTexture(ie.__webglTexture),a.memory.textures--),F.depthTexture&&F.depthTexture.dispose(),F.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(N.__webglFramebuffer[z]))for(let W=0;W<N.__webglFramebuffer[z].length;W++)s.deleteFramebuffer(N.__webglFramebuffer[z][W]);else s.deleteFramebuffer(N.__webglFramebuffer[z]);N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer[z])}else{if(Array.isArray(N.__webglFramebuffer))for(let z=0;z<N.__webglFramebuffer.length;z++)s.deleteFramebuffer(N.__webglFramebuffer[z]);else s.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&s.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let z=0;z<N.__webglColorRenderbuffer.length;z++)N.__webglColorRenderbuffer[z]&&s.deleteRenderbuffer(N.__webglColorRenderbuffer[z]);N.__webglDepthRenderbuffer&&s.deleteRenderbuffer(N.__webglDepthRenderbuffer)}if(F.isWebGLMultipleRenderTargets)for(let z=0,W=ne.length;z<W;z++){let J=i.get(ne[z]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(ne[z])}i.remove(ne),i.remove(F)})(A)}function T(w){let A=i.get(w);s.deleteTexture(A.__webglTexture);let F=w.source;delete u.get(F)[A.__cacheKey],a.memory.textures--}let I=0;function D(w,A){let F=i.get(w);if(w.isVideoTexture&&(function(ne){let N=a.render.frame;h.get(ne)!==N&&(h.set(ne,N),ne.update())})(w),w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){let ne=w.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(ne.complete!==!1)return void oe(F,w,A);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+A)}let V={[on]:s.REPEAT,[zi]:s.CLAMP_TO_EDGE,[Ho]:s.MIRRORED_REPEAT},L={[jt]:s.NEAREST,[Yl]:s.NEAREST_MIPMAP_NEAREST,[ja]:s.NEAREST_MIPMAP_LINEAR,[Jt]:s.LINEAR,[Td]:s.LINEAR_MIPMAP_NEAREST,[qr]:s.LINEAR_MIPMAP_LINEAR},U={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function H(w,A,F){if(F?(s.texParameteri(w,s.TEXTURE_WRAP_S,V[A.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,V[A.wrapT]),w!==s.TEXTURE_3D&&w!==s.TEXTURE_2D_ARRAY||s.texParameteri(w,s.TEXTURE_WRAP_R,V[A.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,L[A.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,L[A.minFilter])):(s.texParameteri(w,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(w,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),w!==s.TEXTURE_3D&&w!==s.TEXTURE_2D_ARRAY||s.texParameteri(w,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),A.wrapS===zi&&A.wrapT===zi||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(w,s.TEXTURE_MAG_FILTER,M(A.magFilter)),s.texParameteri(w,s.TEXTURE_MIN_FILTER,M(A.minFilter)),A.minFilter!==jt&&A.minFilter!==Jt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,U[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ne=e.get("EXT_texture_filter_anisotropic");if(A.magFilter===jt||A.minFilter!==ja&&A.minFilter!==qr||A.type===tn&&e.has("OES_texture_float_linear")===!1||o===!1&&A.type===Ws&&e.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||i.get(A).__currentAnisotropy)&&(s.texParameterf(w,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,n.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy)}}function X(w,A){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,A.addEventListener("dispose",E));let ne=A.source,N=u.get(ne);N===void 0&&(N={},u.set(ne,N));let ie=(function(z){let W=[];return W.push(z.wrapS),W.push(z.wrapT),W.push(z.wrapR||0),W.push(z.magFilter),W.push(z.minFilter),W.push(z.anisotropy),W.push(z.internalFormat),W.push(z.format),W.push(z.type),W.push(z.generateMipmaps),W.push(z.premultiplyAlpha),W.push(z.flipY),W.push(z.unpackAlignment),W.push(z.colorSpace),W.join()})(A);if(ie!==w.__cacheKey){N[ie]===void 0&&(N[ie]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,F=!0),N[ie].usedTimes++;let z=N[w.__cacheKey];z!==void 0&&(N[w.__cacheKey].usedTimes--,z.usedTimes===0&&T(A)),w.__cacheKey=ie,w.__webglTexture=N[ie].texture}return F}function oe(w,A,F){let ne=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ne=s.TEXTURE_3D);let N=X(w,A),ie=A.source;t.bindTexture(ne,w.__webglTexture,s.TEXTURE0+F);let z=i.get(ie);if(ie.version!==z.__version||N===!0){t.activeTexture(s.TEXTURE0+F);let W=at.getPrimaries(at.workingColorSpace),J=A.colorSpace===Ri?null:at.getPrimaries(A.colorSpace),ce=A.colorSpace===Ri||W===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let ee=(function(q){return!o&&(q.wrapS!==zi||q.wrapT!==zi||q.minFilter!==jt&&q.minFilter!==Jt)})(A)&&f(A.image)===!1,S=y(A.image,ee,!1,n.maxTextureSize);S=_e(A,S);let ae=f(S)||o,Y=r.convert(A.format,A.colorSpace),te,ye=r.convert(A.type),we=v(A.internalFormat,Y,ye,A.colorSpace,A.isVideoTexture);H(ne,A,ae);let be=A.mipmaps,Ie=o&&A.isVideoTexture!==!0&&we!==kh,Be=z.__version===void 0||N===!0,Pe=x(A,S,ae);if(A.isDepthTexture)we=s.DEPTH_COMPONENT,o?we=A.type===tn?s.DEPTH_COMPONENT32F:A.type===en?s.DEPTH_COMPONENT24:A.type===Tn?s.DEPTH24_STENCIL8:s.DEPTH_COMPONENT16:A.type===tn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===Rn&&we===s.DEPTH_COMPONENT&&A.type!==Hl&&A.type!==en&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=en,ye=r.convert(A.type)),A.format===us&&we===s.DEPTH_COMPONENT&&(we=s.DEPTH_STENCIL,A.type!==Tn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=Tn,ye=r.convert(A.type))),Be&&(Ie?t.texStorage2D(s.TEXTURE_2D,1,we,S.width,S.height):t.texImage2D(s.TEXTURE_2D,0,we,S.width,S.height,0,Y,ye,null));else if(A.isDataTexture)if(be.length>0&&ae){Ie&&Be&&t.texStorage2D(s.TEXTURE_2D,Pe,we,be[0].width,be[0].height);for(let q=0,ve=be.length;q<ve;q++)te=be[q],Ie?t.texSubImage2D(s.TEXTURE_2D,q,0,0,te.width,te.height,Y,ye,te.data):t.texImage2D(s.TEXTURE_2D,q,we,te.width,te.height,0,Y,ye,te.data);A.generateMipmaps=!1}else Ie?(Be&&t.texStorage2D(s.TEXTURE_2D,Pe,we,S.width,S.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,Y,ye,S.data)):t.texImage2D(s.TEXTURE_2D,0,we,S.width,S.height,0,Y,ye,S.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ie&&Be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,we,be[0].width,be[0].height,S.depth);for(let q=0,ve=be.length;q<ve;q++)te=be[q],A.format!==Ti?Y!==null?Ie?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,te.width,te.height,S.depth,Y,te.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,we,te.width,te.height,S.depth,0,te.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?t.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,te.width,te.height,S.depth,Y,ye,te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,q,we,te.width,te.height,S.depth,0,Y,ye,te.data)}else{Ie&&Be&&t.texStorage2D(s.TEXTURE_2D,Pe,we,be[0].width,be[0].height);for(let q=0,ve=be.length;q<ve;q++)te=be[q],A.format!==Ti?Y!==null?Ie?t.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,te.width,te.height,Y,te.data):t.compressedTexImage2D(s.TEXTURE_2D,q,we,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?t.texSubImage2D(s.TEXTURE_2D,q,0,0,te.width,te.height,Y,ye,te.data):t.texImage2D(s.TEXTURE_2D,q,we,te.width,te.height,0,Y,ye,te.data)}else if(A.isDataArrayTexture)Ie?(Be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,we,S.width,S.height,S.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,S.width,S.height,S.depth,Y,ye,S.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,we,S.width,S.height,S.depth,0,Y,ye,S.data);else if(A.isData3DTexture)Ie?(Be&&t.texStorage3D(s.TEXTURE_3D,Pe,we,S.width,S.height,S.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,S.width,S.height,S.depth,Y,ye,S.data)):t.texImage3D(s.TEXTURE_3D,0,we,S.width,S.height,S.depth,0,Y,ye,S.data);else if(A.isFramebufferTexture){if(Be)if(Ie)t.texStorage2D(s.TEXTURE_2D,Pe,we,S.width,S.height);else{let q=S.width,ve=S.height;for(let Re=0;Re<Pe;Re++)t.texImage2D(s.TEXTURE_2D,Re,we,q,ve,0,Y,ye,null),q>>=1,ve>>=1}}else if(be.length>0&&ae){Ie&&Be&&t.texStorage2D(s.TEXTURE_2D,Pe,we,be[0].width,be[0].height);for(let q=0,ve=be.length;q<ve;q++)te=be[q],Ie?t.texSubImage2D(s.TEXTURE_2D,q,0,0,Y,ye,te):t.texImage2D(s.TEXTURE_2D,q,we,Y,ye,te);A.generateMipmaps=!1}else Ie?(Be&&t.texStorage2D(s.TEXTURE_2D,Pe,we,S.width,S.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,Y,ye,S)):t.texImage2D(s.TEXTURE_2D,0,we,Y,ye,S);_(A,ae)&&g(ne),z.__version=ie.version,A.onUpdate&&A.onUpdate(A)}w.__version=A.version}function $(w,A,F,ne,N,ie){let z=r.convert(F.format,F.colorSpace),W=r.convert(F.type),J=v(F.internalFormat,z,W,F.colorSpace);if(!i.get(A).__hasExternalTextures){let ce=Math.max(1,A.width>>ie),ee=Math.max(1,A.height>>ie);N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?t.texImage3D(N,ie,J,ce,ee,A.depth,0,z,W,null):t.texImage2D(N,ie,J,ce,ee,0,z,W,null)}t.bindFramebuffer(s.FRAMEBUFFER,w),Z(A)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,N,i.get(F).__webglTexture,0,G(A)):(N===s.TEXTURE_2D||N>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,N,i.get(F).__webglTexture,ie),t.bindFramebuffer(s.FRAMEBUFFER,null)}function O(w,A,F){if(s.bindRenderbuffer(s.RENDERBUFFER,w),A.depthBuffer&&!A.stencilBuffer){let ne=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(F||Z(A)){let N=A.depthTexture;N&&N.isDepthTexture&&(N.type===tn?ne=s.DEPTH_COMPONENT32F:N.type===en&&(ne=s.DEPTH_COMPONENT24));let ie=G(A);Z(A)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie,ne,A.width,A.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,ne,A.width,A.height)}else s.renderbufferStorage(s.RENDERBUFFER,ne,A.width,A.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,w)}else if(A.depthBuffer&&A.stencilBuffer){let ne=G(A);F&&Z(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,s.DEPTH24_STENCIL8,A.width,A.height):Z(A)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,s.DEPTH24_STENCIL8,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,w)}else{let ne=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let N=0;N<ne.length;N++){let ie=ne[N],z=r.convert(ie.format,ie.colorSpace),W=r.convert(ie.type),J=v(ie.internalFormat,z,W,ie.colorSpace),ce=G(A);F&&Z(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,J,A.width,A.height):Z(A)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,J,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,J,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function k(w){let A=i.get(w),F=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!A.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");(function(ne,N){if(N&&N.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,ne),!N.depthTexture||!N.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(N.depthTexture).__webglTexture&&N.depthTexture.image.width===N.width&&N.depthTexture.image.height===N.height||(N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0),D(N.depthTexture,0);let ie=i.get(N.depthTexture).__webglTexture,z=G(N);if(N.depthTexture.format===Rn)Z(N)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0,z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0);else{if(N.depthTexture.format!==us)throw new Error("Unknown depthTexture format");Z(N)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0,z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0)}})(A.__webglFramebuffer,w)}else if(F){A.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[ne]),A.__webglDepthbuffer[ne]=s.createRenderbuffer(),O(A.__webglDepthbuffer[ne],w,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=s.createRenderbuffer(),O(A.__webglDepthbuffer,w,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function G(w){return Math.min(n.maxSamples,w.samples)}function Z(w){let A=i.get(w);return o&&w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function _e(w,A){let F=w.colorSpace,ne=w.format,N=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Bo||F!==Vi&&F!==Ri&&(at.getTransfer(F)===ht?o===!1?e.has("EXT_sRGB")===!0&&ne===Ti?(w.format=Bo,w.minFilter=Jt,w.generateMipmaps=!1):A=na.sRGBToLinear(A):ne===Ti&&N===Sn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),A}this.allocateTextureUnit=function(){let w=I;return w>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+n.maxTextures),I+=1,w},this.resetTextureUnits=function(){I=0},this.setTexture2D=D,this.setTexture2DArray=function(w,A){let F=i.get(w);w.version>0&&F.__version!==w.version?oe(F,w,A):t.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+A)},this.setTexture3D=function(w,A){let F=i.get(w);w.version>0&&F.__version!==w.version?oe(F,w,A):t.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+A)},this.setTextureCube=function(w,A){let F=i.get(w);w.version>0&&F.__version!==w.version?(function(ne,N,ie){if(N.image.length!==6)return;let z=X(ne,N),W=N.source;t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+ie);let J=i.get(W);if(W.version!==J.__version||z===!0){t.activeTexture(s.TEXTURE0+ie);let ce=at.getPrimaries(at.workingColorSpace),ee=N.colorSpace===Ri?null:at.getPrimaries(N.colorSpace),S=N.colorSpace===Ri||ce===ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,N.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,N.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,S);let ae=N.isCompressedTexture||N.image[0].isCompressedTexture,Y=N.image[0]&&N.image[0].isDataTexture,te=[];for(let ue=0;ue<6;ue++)te[ue]=ae||Y?Y?N.image[ue].image:N.image[ue]:y(N.image[ue],!1,!0,n.maxCubemapSize),te[ue]=_e(N,te[ue]);let ye=te[0],we=f(ye)||o,be=r.convert(N.format,N.colorSpace),Ie=r.convert(N.type),Be=v(N.internalFormat,be,Ie,N.colorSpace),Pe=o&&N.isVideoTexture!==!0,q=J.__version===void 0||z===!0,ve,Re=x(N,ye,we);if(H(s.TEXTURE_CUBE_MAP,N,we),ae){Pe&&q&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Re,Be,ye.width,ye.height);for(let ue=0;ue<6;ue++){ve=te[ue].mipmaps;for(let xe=0;xe<ve.length;xe++){let Me=ve[xe];N.format!==Ti?be!==null?Pe?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe,0,0,Me.width,Me.height,be,Me.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe,Be,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe,0,0,Me.width,Me.height,be,Ie,Me.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe,Be,Me.width,Me.height,0,be,Ie,Me.data)}}}else{ve=N.mipmaps,Pe&&q&&(ve.length>0&&Re++,t.texStorage2D(s.TEXTURE_CUBE_MAP,Re,Be,te[0].width,te[0].height));for(let ue=0;ue<6;ue++)if(Y){Pe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,te[ue].width,te[ue].height,be,Ie,te[ue].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Be,te[ue].width,te[ue].height,0,be,Ie,te[ue].data);for(let xe=0;xe<ve.length;xe++){let Me=ve[xe].image[ue].image;Pe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe+1,0,0,Me.width,Me.height,be,Ie,Me.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe+1,Be,Me.width,Me.height,0,be,Ie,Me.data)}}else{Pe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,be,Ie,te[ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Be,be,Ie,te[ue]);for(let xe=0;xe<ve.length;xe++){let Me=ve[xe];Pe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe+1,0,0,be,Ie,Me.image[ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,xe+1,Be,be,Ie,Me.image[ue])}}}_(N,we)&&g(s.TEXTURE_CUBE_MAP),J.__version=W.version,N.onUpdate&&N.onUpdate(N)}ne.__version=N.version})(F,w,A):t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+A)},this.rebindTextures=function(w,A,F){let ne=i.get(w);A!==void 0&&$(ne.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&k(w)},this.setupRenderTarget=function(w){let A=w.texture,F=i.get(w),ne=i.get(A);w.addEventListener("dispose",b),w.isWebGLMultipleRenderTargets!==!0&&(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=A.version,a.memory.textures++);let N=w.isWebGLCubeRenderTarget===!0,ie=w.isWebGLMultipleRenderTargets===!0,z=f(w)||o;if(N){F.__webglFramebuffer=[];for(let W=0;W<6;W++)if(o&&A.mipmaps&&A.mipmaps.length>0){F.__webglFramebuffer[W]=[];for(let J=0;J<A.mipmaps.length;J++)F.__webglFramebuffer[W][J]=s.createFramebuffer()}else F.__webglFramebuffer[W]=s.createFramebuffer()}else{if(o&&A.mipmaps&&A.mipmaps.length>0){F.__webglFramebuffer=[];for(let W=0;W<A.mipmaps.length;W++)F.__webglFramebuffer[W]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(ie)if(n.drawBuffers){let W=w.texture;for(let J=0,ce=W.length;J<ce;J++){let ee=i.get(W[J]);ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&Z(w)===!1){let W=ie?A:[A];F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let J=0;J<W.length;J++){let ce=W[J];F.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[J]);let ee=r.convert(ce.format,ce.colorSpace),S=r.convert(ce.type),ae=v(ce.internalFormat,ee,S,ce.colorSpace,w.isXRRenderTarget===!0),Y=G(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,ae,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,F.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),O(F.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(N){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),H(s.TEXTURE_CUBE_MAP,A,z);for(let W=0;W<6;W++)if(o&&A.mipmaps&&A.mipmaps.length>0)for(let J=0;J<A.mipmaps.length;J++)$(F.__webglFramebuffer[W][J],w,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+W,J);else $(F.__webglFramebuffer[W],w,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);_(A,z)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){let W=w.texture;for(let J=0,ce=W.length;J<ce;J++){let ee=W[J],S=i.get(ee);t.bindTexture(s.TEXTURE_2D,S.__webglTexture),H(s.TEXTURE_2D,ee,z),$(F.__webglFramebuffer,w,ee,s.COLOR_ATTACHMENT0+J,s.TEXTURE_2D,0),_(ee,z)&&g(s.TEXTURE_2D)}t.unbindTexture()}else{let W=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?W=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(W,ne.__webglTexture),H(W,A,z),o&&A.mipmaps&&A.mipmaps.length>0)for(let J=0;J<A.mipmaps.length;J++)$(F.__webglFramebuffer[J],w,A,s.COLOR_ATTACHMENT0,W,J);else $(F.__webglFramebuffer,w,A,s.COLOR_ATTACHMENT0,W,0);_(A,z)&&g(W),t.unbindTexture()}w.depthBuffer&&k(w)},this.updateRenderTargetMipmap=function(w){let A=f(w)||o,F=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let ne=0,N=F.length;ne<N;ne++){let ie=F[ne];if(_(ie,A)){let z=w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,W=i.get(ie).__webglTexture;t.bindTexture(z,W),g(z),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(o&&w.samples>0&&Z(w)===!1){let A=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],F=w.width,ne=w.height,N=s.COLOR_BUFFER_BIT,ie=[],z=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=i.get(w),J=w.isWebGLMultipleRenderTargets===!0;if(J)for(let ce=0;ce<A.length;ce++)t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,W.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,W.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,W.__webglFramebuffer);for(let ce=0;ce<A.length;ce++){ie.push(s.COLOR_ATTACHMENT0+ce),w.depthBuffer&&ie.push(z);let ee=W.__ignoreDepthValues!==void 0&&W.__ignoreDepthValues;if(ee===!1&&(w.depthBuffer&&(N|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&(N|=s.STENCIL_BUFFER_BIT)),J&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,W.__webglColorRenderbuffer[ce]),ee===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[z]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[z])),J){let S=i.get(A[ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,S,0)}s.blitFramebuffer(0,0,F,ne,0,0,F,ne,N,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ie)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let ce=0;ce<A.length;ce++){t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,W.__webglColorRenderbuffer[ce]);let ee=i.get(A[ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,W.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,ee,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,W.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=k,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Z}function mp(s,e,t){let i=t.isWebGL2;return{convert:function(n,r=""){let a,o=at.getTransfer(r);if(n===Sn)return s.UNSIGNED_BYTE;if(n===Dh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Uh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return s.BYTE;if(n===1011)return s.SHORT;if(n===Hl)return s.UNSIGNED_SHORT;if(n===Ih)return s.INT;if(n===en)return s.UNSIGNED_INT;if(n===tn)return s.FLOAT;if(n===Ws)return i?s.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(n===1021)return s.ALPHA;if(n===Ti)return s.RGBA;if(n===1024)return s.LUMINANCE;if(n===1025)return s.LUMINANCE_ALPHA;if(n===Rn)return s.DEPTH_COMPONENT;if(n===us)return s.DEPTH_STENCIL;if(n===Bo)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(n===1028)return s.RED;if(n===Nh)return s.RED_INTEGER;if(n===1030)return s.RG;if(n===Bh)return s.RG_INTEGER;if(n===Oh)return s.RGBA_INTEGER;if(n===$a||n===qa||n===Ya||n===Za)if(o===ht){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(n===$a)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ya)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Za)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(n===$a)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ya)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Za)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===Zl||n===Jl||n===Kl||n===Ql){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(n===Zl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ql)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===kh)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===ec||n===tc){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(n===ec)return o===ht?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===tc)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(n===ic||n===nc||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===dc||n===uc||n===pc||n===fc||n===mc){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(n===ic)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ac)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fc)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mc)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===Ja||n===gc||n===yc){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(n===Ja)return o===ht?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===vc||n===_c||n===xc){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(n===Ja)return a.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_c)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===Tn?i?s.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[n]!==void 0?s[n]:null}}}var Ko=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},De=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},gp={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,i),_=this._getHandJoint(l,y);f!==null&&(_.matrix.fromArray(f.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=f.radius),_.visible=f!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,m=.005;l.inputState.pinching&&u>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gp)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new De;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Qo=class extends Pi{constructor(e,t){super();let i=this,n=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,m=null,y=t.getContextAttributes(),f=null,_=null,g=[],v=[],x=new ge,M=null,E=new kt;E.layers.enable(1),E.viewport=new ct;let b=new kt;b.layers.enable(2),b.viewport=new ct;let T=[E,b],I=new Ko;I.layers.enable(1),I.layers.enable(2);let D=null,V=null;function L(G){let Z=v.indexOf(G.inputSource);if(Z===-1)return;let _e=g[Z];_e!==void 0&&(_e.update(G.inputSource,G.frame,l||a),_e.dispatchEvent({type:G.type,data:G.inputSource}))}function U(){n.removeEventListener("select",L),n.removeEventListener("selectstart",L),n.removeEventListener("selectend",L),n.removeEventListener("squeeze",L),n.removeEventListener("squeezestart",L),n.removeEventListener("squeezeend",L),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",H);for(let G=0;G<g.length;G++){let Z=v[G];Z!==null&&(v[G]=null,g[G].disconnect(Z))}D=null,V=null,e.setRenderTarget(f),p=null,u=null,d=null,n=null,_=null,k.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),i.dispatchEvent({type:"sessionend"})}function H(G){for(let Z=0;Z<G.removed.length;Z++){let _e=G.removed[Z],w=v.indexOf(_e);w>=0&&(v[w]=null,g[w].disconnect(_e))}for(let Z=0;Z<G.added.length;Z++){let _e=G.added[Z],w=v.indexOf(_e);if(w===-1){for(let F=0;F<g.length;F++){if(F>=v.length){v.push(_e),w=F;break}if(v[F]===null){v[F]=_e,w=F;break}}if(w===-1)break}let A=g[w];A&&A.connect(_e)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Z=g[G];return Z===void 0&&(Z=new Gs,g[G]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(G){let Z=g[G];return Z===void 0&&(Z=new Gs,g[G]=Z),Z.getGripSpace()},this.getHand=function(G){let Z=g[G];return Z===void 0&&(Z=new Gs,g[G]=Z),Z.getHandSpace()},this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(G){if(n=G,n!==null){if(f=e.getRenderTarget(),n.addEventListener("select",L),n.addEventListener("selectstart",L),n.addEventListener("selectend",L),n.addEventListener("squeeze",L),n.addEventListener("squeezestart",L),n.addEventListener("squeezeend",L),n.addEventListener("end",U),n.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),n.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let Z={antialias:n.renderState.layers!==void 0||y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,t,Z),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Wi(p.framebufferWidth,p.framebufferHeight,{format:Ti,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let Z=null,_e=null,w=null;y.depth&&(w=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=y.stencil?us:Rn,_e=y.stencil?Tn:en);let A={colorFormat:t.RGBA8,depthFormat:w,scaleFactor:r};d=new XRWebGLBinding(n,t),u=d.createProjectionLayer(A),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Wi(u.textureWidth,u.textureHeight,{format:Ti,type:Sn,depthTexture:new ua(u.textureWidth,u.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0}),e.properties.get(_).__ignoreDepthValues=u.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),k.setContext(n),k.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};let X=new P,oe=new P;function $(G,Z){Z===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Z.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(n===null)return;I.near=b.near=E.near=G.near,I.far=b.far=E.far=G.far,D===I.near&&V===I.far||(n.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,V=I.far);let Z=G.parent,_e=I.cameras;$(I,Z);for(let w=0;w<_e.length;w++)$(_e[w],Z);_e.length===2?(function(w,A,F){X.setFromMatrixPosition(A.matrixWorld),oe.setFromMatrixPosition(F.matrixWorld);let ne=X.distanceTo(oe),N=A.projectionMatrix.elements,ie=F.projectionMatrix.elements,z=N[14]/(N[10]-1),W=N[14]/(N[10]+1),J=(N[9]+1)/N[5],ce=(N[9]-1)/N[5],ee=(N[8]-1)/N[0],S=(ie[8]+1)/ie[0],ae=z*ee,Y=z*S,te=ne/(-ee+S),ye=te*-ee;A.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(ye),w.translateZ(te),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert();let we=z+te,be=W+te,Ie=ae-ye,Be=Y+(ne-ye),Pe=J*W/be*we,q=ce*W/be*we;w.projectionMatrix.makePerspective(Ie,Be,Pe,q,we,be),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()})(I,E,b):I.projectionMatrix.copy(E.projectionMatrix),(function(w,A,F){F===null?w.matrix.copy(A.matrixWorld):(w.matrix.copy(F.matrixWorld),w.matrix.invert(),w.matrix.multiply(A.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(A.projectionMatrix),w.projectionMatrixInverse.copy(A.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*Xs*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)})(G,I,Z)},this.getCamera=function(){return I},this.getFoveation=function(){if(u!==null||p!==null)return c},this.setFoveation=function(G){c=G,u!==null&&(u.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)};let O=null,k=new Wh;k.setAnimationLoop((function(G,Z){if(h=Z.getViewerPose(l||a),m=Z,h!==null){let _e=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let w=!1;_e.length!==I.cameras.length&&(I.cameras.length=0,w=!0);for(let A=0;A<_e.length;A++){let F=_e[A],ne=null;if(p!==null)ne=p.getViewport(F);else{let ie=d.getViewSubImage(u,F);ne=ie.viewport,A===0&&(e.setRenderTargetTextures(_,ie.colorTexture,u.ignoreDepthValues?void 0:ie.depthStencilTexture),e.setRenderTarget(_))}let N=T[A];N===void 0&&(N=new kt,N.layers.enable(A),N.viewport=new ct,T[A]=N),N.matrix.fromArray(F.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(F.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(ne.x,ne.y,ne.width,ne.height),A===0&&(I.matrix.copy(N.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),w===!0&&I.cameras.push(N)}}for(let _e=0;_e<g.length;_e++){let w=v[_e],A=g[_e];w!==null&&A!==void 0&&A.update(w,Z,l||a)}O&&O(G,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),m=null})),this.setAnimationLoop=function(G){O=G},this.dispose=function(){}}};function yp(s,e){function t(n,r){n.matrixAutoUpdate===!0&&n.updateMatrix(),r.value.copy(n.matrix)}function i(n,r){n.opacity.value=r.opacity,r.color&&n.diffuse.value.copy(r.color),r.emissive&&n.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(n.map.value=r.map,t(r.map,n.mapTransform)),r.alphaMap&&(n.alphaMap.value=r.alphaMap,t(r.alphaMap,n.alphaMapTransform)),r.bumpMap&&(n.bumpMap.value=r.bumpMap,t(r.bumpMap,n.bumpMapTransform),n.bumpScale.value=r.bumpScale,r.side===Gt&&(n.bumpScale.value*=-1)),r.normalMap&&(n.normalMap.value=r.normalMap,t(r.normalMap,n.normalMapTransform),n.normalScale.value.copy(r.normalScale),r.side===Gt&&n.normalScale.value.negate()),r.displacementMap&&(n.displacementMap.value=r.displacementMap,t(r.displacementMap,n.displacementMapTransform),n.displacementScale.value=r.displacementScale,n.displacementBias.value=r.displacementBias),r.emissiveMap&&(n.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,n.emissiveMapTransform)),r.specularMap&&(n.specularMap.value=r.specularMap,t(r.specularMap,n.specularMapTransform)),r.alphaTest>0&&(n.alphaTest.value=r.alphaTest);let a=e.get(r).envMap;if(a&&(n.envMap.value=a,n.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=r.reflectivity,n.ior.value=r.ior,n.refractionRatio.value=r.refractionRatio),r.lightMap){n.lightMap.value=r.lightMap;let o=s._useLegacyLights===!0?Math.PI:1;n.lightMapIntensity.value=r.lightMapIntensity*o,t(r.lightMap,n.lightMapTransform)}r.aoMap&&(n.aoMap.value=r.aoMap,n.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,r){r.color.getRGB(n.fogColor.value,Vh(s)),r.isFog?(n.fogNear.value=r.near,n.fogFar.value=r.far):r.isFogExp2&&(n.fogDensity.value=r.density)},refreshMaterialUniforms:function(n,r,a,o,c){r.isMeshBasicMaterial||r.isMeshLambertMaterial?i(n,r):r.isMeshToonMaterial?(i(n,r),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(n,r)):r.isMeshPhongMaterial?(i(n,r),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(n,r)):r.isMeshStandardMaterial?(i(n,r),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),e.get(h).envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(n,r),r.isMeshPhysicalMaterial&&(function(l,h,d){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Gt&&l.clearcoatNormalScale.value.negate())),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=d.texture,l.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(n,r,c)):r.isMeshMatcapMaterial?(i(n,r),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(n,r)):r.isMeshDepthMaterial?i(n,r):r.isMeshDistanceMaterial?(i(n,r),(function(l,h){let d=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(d.matrixWorld),l.nearDistance.value=d.shadow.camera.near,l.farDistance.value=d.shadow.camera.far})(n,r)):r.isMeshNormalMaterial?i(n,r):r.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(n,r),r.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(n,r)):r.isPointsMaterial?(function(l,h,d,u){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*d,l.scale.value=.5*u,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(n,r,a,o):r.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(n,r):r.isShadowMaterial?(n.color.value.copy(r.color),n.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function vp(s,e,t,i){let n={},r={},a=[],o=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(d,u,p,m){let y=d.value,f=u+"_"+p;if(m[f]===void 0)return m[f]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let _=m[f];if(typeof y=="number"||typeof y=="boolean"){if(_!==y)return m[f]=y,!0}else if(_.equals(y)===!1)return _.copy(y),!0}return!1}function l(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),s.deleteBuffer(n[u.id]),delete n[u.id],delete r[u.id]}return{bind:function(d,u){let p=u.program;i.uniformBlockBinding(d,p)},update:function(d,u){let p=n[d.id];p===void 0&&((function(f){let _=f.uniforms,g=0,v=16;for(let M=0,E=_.length;M<E;M++){let b=Array.isArray(_[M])?_[M]:[_[M]];for(let T=0,I=b.length;T<I;T++){let D=b[T],V=Array.isArray(D.value)?D.value:[D.value];for(let L=0,U=V.length;L<U;L++){let H=l(V[L]),X=g%v;X!==0&&v-X<H.boundary&&(g+=v-X),D.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=g,g+=H.storage}}}let x=g%v;x>0&&(g+=v-x),f.__size=g,f.__cache={}})(d),p=(function(f){let _=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=_;let g=s.createBuffer(),v=f.__size,x=f.usage;return s.bindBuffer(s.UNIFORM_BUFFER,g),s.bufferData(s.UNIFORM_BUFFER,v,x),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,g),g})(d),n[d.id]=p,d.addEventListener("dispose",h));let m=u.program;i.updateUBOMapping(d,m);let y=e.render.frame;r[d.id]!==y&&((function(f){let _=n[f.id],g=f.uniforms,v=f.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let x=0,M=g.length;x<M;x++){let E=Array.isArray(g[x])?g[x]:[g[x]];for(let b=0,T=E.length;b<T;b++){let I=E[b];if(c(I,x,b,v)===!0){let D=I.__offset,V=Array.isArray(I.value)?I.value:[I.value],L=0;for(let U=0;U<V.length;U++){let H=V[U],X=l(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,D+L,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,L),L+=X.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)})(d),r[d.id]=y)},dispose:function(){for(let d in n)s.deleteBuffer(n[d]);a=[],n={},r={}}}}var qs=class{constructor(e={}){let{canvas:t=Rd(),context:i=null,depth:n=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e,u;this.isWebGLRenderer=!0,u=i!==null?i.getContextAttributes().alpha:a;let p=new Uint32Array(4),m=new Int32Array(4),y=null,f=null,_=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_t,this._useLegacyLights=!1,this.toneMapping=sn,this.toneMappingExposure=1;let v=this,x=!1,M=0,E=0,b=null,T=-1,I=null,D=new ct,V=new ct,L=null,U=new Le(0),H=0,X=t.width,oe=t.height,$=1,O=null,k=null,G=new ct(0,0,X,oe),Z=new ct(0,0,X,oe),_e=!1,w=new ms,A=!1,F=!1,ne=null,N=new $e,ie=new ge,z=new P,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function J(){return b===null?$:1}let ce,ee,S,ae,Y,te,ye,we,be,Ie,Be,Pe,q,ve,Re,ue,xe,Me,ot,it,B,Ee,He,ze,K=i;function nt(C,j){for(let se=0;se<C.length;se++){let he=C[se],de=t.getContext(he,j);if(de!==null)return de}return null}try{let C={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",ri,!1),t.addEventListener("webglcontextrestored",qt,!1),t.addEventListener("webglcontextcreationerror",St,!1),K===null){let j=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&j.shift(),K=nt(j,C),K===null)throw nt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&K instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),K.getShaderPrecisionFormat===void 0&&(K.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}function et(){ce=new Qd(K),ee=new Yd(K,ce,e),ce.init(ee),Ee=new mp(K,ce,ee),S=new pp(K,ce,ee),ae=new iu(K),Y=new sp,te=new fp(K,ce,S,Y,ee,Ee,ae),ye=new Jd(v),we=new Kd(v),be=new Xd(K,ee),He=new $d(K,ce,be,ee),Ie=new eu(K,be,ae,He),Be=new au(K,Ie,be,ae),ot=new ru(K,ee,te),ue=new Zd(Y),Pe=new np(v,ye,we,ce,ee,He,ue),q=new yp(v,Y),ve=new ap,Re=new dp(ce,ee),Me=new jd(v,ye,we,S,Be,u,c),xe=new up(v,Be,ee),ze=new vp(K,ae,ee,S),it=new qd(K,ce,ae,ee),B=new tu(K,ce,ae,ee),ae.programs=Pe.programs,v.capabilities=ee,v.extensions=ce,v.properties=Y,v.renderLists=ve,v.shadowMap=xe,v.state=S,v.info=ae}et();let lt=new Qo(v,K);function ri(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function qt(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let C=ae.autoReset,j=xe.enabled,se=xe.autoUpdate,he=xe.needsUpdate,de=xe.type;et(),ae.autoReset=C,xe.enabled=j,xe.autoUpdate=se,xe.needsUpdate=he,xe.type=de}function St(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Tt(C){let j=C.target;j.removeEventListener("dispose",Tt),(function(se){(function(he){let de=Y.get(he).programs;de!==void 0&&(de.forEach((function(Ae){Pe.releaseProgram(Ae)})),he.isShaderMaterial&&Pe.releaseShaderCache(he))})(se),Y.remove(se)})(j)}function Ui(C,j,se){C.transparent===!0&&C.side===2&&C.forceSinglePass===!1?(C.side=Gt,C.needsUpdate=!0,le(C,j,se),C.side=an,C.needsUpdate=!0,le(C,j,se),C.side=2):le(C,j,se)}this.xr=lt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let C=ce.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ce.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(C){C!==void 0&&($=C,this.setSize(X,oe,!1))},this.getSize=function(C){return C.set(X,oe)},this.setSize=function(C,j,se=!0){lt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(X=C,oe=j,t.width=Math.floor(C*$),t.height=Math.floor(j*$),se===!0&&(t.style.width=C+"px",t.style.height=j+"px"),this.setViewport(0,0,C,j))},this.getDrawingBufferSize=function(C){return C.set(X*$,oe*$).floor()},this.setDrawingBufferSize=function(C,j,se){X=C,oe=j,$=se,t.width=Math.floor(C*se),t.height=Math.floor(j*se),this.setViewport(0,0,C,j)},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy(G)},this.setViewport=function(C,j,se,he){C.isVector4?G.set(C.x,C.y,C.z,C.w):G.set(C,j,se,he),S.viewport(D.copy(G).multiplyScalar($).floor())},this.getScissor=function(C){return C.copy(Z)},this.setScissor=function(C,j,se,he){C.isVector4?Z.set(C.x,C.y,C.z,C.w):Z.set(C,j,se,he),S.scissor(V.copy(Z).multiplyScalar($).floor())},this.getScissorTest=function(){return _e},this.setScissorTest=function(C){S.setScissorTest(_e=C)},this.setOpaqueSort=function(C){O=C},this.setTransparentSort=function(C){k=C},this.getClearColor=function(C){return C.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor.apply(Me,arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha.apply(Me,arguments)},this.clear=function(C=!0,j=!0,se=!0){let he=0;if(C){let de=!1;if(b!==null){let Ae=b.texture.format;de=Ae===Oh||Ae===Bh||Ae===Nh}if(de){let Ae=b.texture.type,Oe=Ae===Sn||Ae===en||Ae===Hl||Ae===Tn||Ae===Dh||Ae===Uh,Ge=Me.getClearColor(),Ve=Me.getClearAlpha(),je=Ge.r,Ye=Ge.g,Ze=Ge.b;Oe?(p[0]=je,p[1]=Ye,p[2]=Ze,p[3]=Ve,K.clearBufferuiv(K.COLOR,0,p)):(m[0]=je,m[1]=Ye,m[2]=Ze,m[3]=Ve,K.clearBufferiv(K.COLOR,0,m))}else he|=K.COLOR_BUFFER_BIT}j&&(he|=K.DEPTH_BUFFER_BIT),se&&(he|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ri,!1),t.removeEventListener("webglcontextrestored",qt,!1),t.removeEventListener("webglcontextcreationerror",St,!1),ve.dispose(),Re.dispose(),Y.dispose(),ye.dispose(),we.dispose(),Be.dispose(),He.dispose(),ze.dispose(),Pe.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",di),lt.removeEventListener("sessionend",ui),ne&&(ne.dispose(),ne=null),bi.stop()},this.renderBufferDirect=function(C,j,se,he,de,Ae){j===null&&(j=W);let Oe=de.isMesh&&de.matrixWorld.determinant()<0,Ge=(function(Rt,oi,Yt,Je,Qe){oi.isScene!==!0&&(oi=W),te.resetTextureUnits();let Rs=oi.fog,za=Je.isMeshStandardMaterial?oi.environment:null,cd=b===null?v.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Vi,hr=(Je.isMeshStandardMaterial?we:ye).get(Je.envMap||za),hd=Je.vertexColors===!0&&!!Yt.attributes.color&&Yt.attributes.color.itemSize===4,dd=!!Yt.attributes.tangent&&(!!Je.normalMap||Je.anisotropy>0),ud=!!Yt.morphAttributes.position,pd=!!Yt.morphAttributes.normal,fd=!!Yt.morphAttributes.color,zl=sn;Je.toneMapped&&(b!==null&&b.isXRRenderTarget!==!0||(zl=v.toneMapping));let Vl=Yt.morphAttributes.position||Yt.morphAttributes.normal||Yt.morphAttributes.color,md=Vl!==void 0?Vl.length:0,tt=Y.get(Je),gd=f.state.lights;if(A===!0&&(F===!0||Rt!==I)){let li=Rt===I&&Je.id===T;ue.setState(Je,Rt,li)}let fi=!1;Je.version===tt.__version?tt.needsLights&&tt.lightsStateVersion!==gd.state.version||tt.outputColorSpace!==cd||Qe.isBatchedMesh&&tt.batching===!1?fi=!0:Qe.isBatchedMesh||tt.batching!==!0?Qe.isInstancedMesh&&tt.instancing===!1?fi=!0:Qe.isInstancedMesh||tt.instancing!==!0?Qe.isSkinnedMesh&&tt.skinning===!1?fi=!0:Qe.isSkinnedMesh||tt.skinning!==!0?Qe.isInstancedMesh&&tt.instancingColor===!0&&Qe.instanceColor===null||Qe.isInstancedMesh&&tt.instancingColor===!1&&Qe.instanceColor!==null||tt.envMap!==hr||Je.fog===!0&&tt.fog!==Rs?fi=!0:tt.numClippingPlanes===void 0||tt.numClippingPlanes===ue.numPlanes&&tt.numIntersection===ue.numIntersection?(tt.vertexAlphas!==hd||tt.vertexTangents!==dd||tt.morphTargets!==ud||tt.morphNormals!==pd||tt.morphColors!==fd||tt.toneMapping!==zl||ee.isWebGL2===!0&&tt.morphTargetsCount!==md)&&(fi=!0):fi=!0:fi=!0:fi=!0:fi=!0:(fi=!0,tt.__version=Je.version);let mn=tt.currentProgram;fi===!0&&(mn=le(Je,oi,Qe));let Wl=!1,As=!1,Va=!1,Nt=mn.getUniforms(),gn=tt.uniforms;if(S.useProgram(mn.program)&&(Wl=!0,As=!0,Va=!0),Je.id!==T&&(T=Je.id,As=!0),Wl||I!==Rt){Nt.setValue(K,"projectionMatrix",Rt.projectionMatrix),Nt.setValue(K,"viewMatrix",Rt.matrixWorldInverse);let li=Nt.map.cameraPosition;li!==void 0&&li.setValue(K,z.setFromMatrixPosition(Rt.matrixWorld)),ee.logarithmicDepthBuffer&&Nt.setValue(K,"logDepthBufFC",2/(Math.log(Rt.far+1)/Math.LN2)),(Je.isMeshPhongMaterial||Je.isMeshToonMaterial||Je.isMeshLambertMaterial||Je.isMeshBasicMaterial||Je.isMeshStandardMaterial||Je.isShaderMaterial)&&Nt.setValue(K,"isOrthographic",Rt.isOrthographicCamera===!0),I!==Rt&&(I=Rt,As=!0,Va=!0)}if(Qe.isSkinnedMesh){Nt.setOptional(K,Qe,"bindMatrix"),Nt.setOptional(K,Qe,"bindMatrixInverse");let li=Qe.skeleton;li&&(ee.floatVertexTextures?(li.boneTexture===null&&li.computeBoneTexture(),Nt.setValue(K,"boneTexture",li.boneTexture,te)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Qe.isBatchedMesh&&(Nt.setOptional(K,Qe,"batchingTexture"),Nt.setValue(K,"batchingTexture",Qe._matricesTexture,te));let Wa=Yt.morphAttributes;(Wa.position!==void 0||Wa.normal!==void 0||Wa.color!==void 0&&ee.isWebGL2===!0)&&ot.update(Qe,Yt,mn),(As||tt.receiveShadow!==Qe.receiveShadow)&&(tt.receiveShadow=Qe.receiveShadow,Nt.setValue(K,"receiveShadow",Qe.receiveShadow)),Je.isMeshGouraudMaterial&&Je.envMap!==null&&(gn.envMap.value=hr,gn.flipEnvMap.value=hr.isCubeTexture&&hr.isRenderTargetTexture===!1?-1:1),As&&(Nt.setValue(K,"toneMappingExposure",v.toneMappingExposure),tt.needsLights&&(mi=Va,(wi=gn).ambientLightColor.needsUpdate=mi,wi.lightProbe.needsUpdate=mi,wi.directionalLights.needsUpdate=mi,wi.directionalLightShadows.needsUpdate=mi,wi.pointLights.needsUpdate=mi,wi.pointLightShadows.needsUpdate=mi,wi.spotLights.needsUpdate=mi,wi.spotLightShadows.needsUpdate=mi,wi.rectAreaLights.needsUpdate=mi,wi.hemisphereLights.needsUpdate=mi),Rs&&Je.fog===!0&&q.refreshFogUniforms(gn,Rs),q.refreshMaterialUniforms(gn,Je,$,oe,ne),cs.upload(K,Ue(tt),gn,te));var wi,mi;if(Je.isShaderMaterial&&Je.uniformsNeedUpdate===!0&&(cs.upload(K,Ue(tt),gn,te),Je.uniformsNeedUpdate=!1),Je.isSpriteMaterial&&Nt.setValue(K,"center",Qe.center),Nt.setValue(K,"modelViewMatrix",Qe.modelViewMatrix),Nt.setValue(K,"normalMatrix",Qe.normalMatrix),Nt.setValue(K,"modelMatrix",Qe.matrixWorld),Je.isShaderMaterial||Je.isRawShaderMaterial){let li=Je.uniformsGroups;for(let Xa=0,yd=li.length;Xa<yd;Xa++)if(ee.isWebGL2){let Xl=li[Xa];ze.update(Xl,mn),ze.bind(Xl,mn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return mn})(C,j,se,he,de);S.setMaterial(he,Oe);let Ve=se.index,je=1;if(he.wireframe===!0){if(Ve=Ie.getWireframeAttribute(se),Ve===void 0)return;je=2}let Ye=se.drawRange,Ze=se.attributes.position,pt=Ye.start*je,pi=(Ye.start+Ye.count)*je;Ae!==null&&(pt=Math.max(pt,Ae.start*je),pi=Math.min(pi,(Ae.start+Ae.count)*je)),Ve!==null?(pt=Math.max(pt,0),pi=Math.min(pi,Ve.count)):Ze!=null&&(pt=Math.max(pt,0),pi=Math.min(pi,Ze.count));let Hi=pi-pt;if(Hi<0||Hi===1/0)return;let fn;He.setup(de,he,Ge,se,Ve);let ft=it;if(Ve!==null&&(fn=be.get(Ve),ft=B,ft.setIndex(fn)),de.isMesh)he.wireframe===!0?(S.setLineWidth(he.wireframeLinewidth*J()),ft.setMode(K.LINES)):ft.setMode(K.TRIANGLES);else if(de.isLine){let Rt=he.linewidth;Rt===void 0&&(Rt=1),S.setLineWidth(Rt*J()),de.isLineSegments?ft.setMode(K.LINES):de.isLineLoop?ft.setMode(K.LINE_LOOP):ft.setMode(K.LINE_STRIP)}else de.isPoints?ft.setMode(K.POINTS):de.isSprite&&ft.setMode(K.TRIANGLES);if(de.isBatchedMesh)ft.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else if(de.isInstancedMesh)ft.renderInstances(pt,Hi,de.count);else if(se.isInstancedBufferGeometry){let Rt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,oi=Math.min(se.instanceCount,Rt);ft.renderInstances(pt,Hi,oi)}else ft.render(pt,Hi)},this.compile=function(C,j,se=null){se===null&&(se=C),f=Re.get(se),f.init(),g.push(f),se.traverseVisible((function(de){de.isLight&&de.layers.test(j.layers)&&(f.pushLight(de),de.castShadow&&f.pushShadow(de))})),C!==se&&C.traverseVisible((function(de){de.isLight&&de.layers.test(j.layers)&&(f.pushLight(de),de.castShadow&&f.pushShadow(de))})),f.setupLights(v._useLegacyLights);let he=new Set;return C.traverse((function(de){let Ae=de.material;if(Ae)if(Array.isArray(Ae))for(let Oe=0;Oe<Ae.length;Oe++){let Ge=Ae[Oe];Ui(Ge,se,de),he.add(Ge)}else Ui(Ae,se,de),he.add(Ae)})),g.pop(),f=null,he},this.compileAsync=function(C,j,se=null){let he=this.compile(C,j,se);return new Promise((de=>{function Ae(){he.forEach((function(Oe){Y.get(Oe).currentProgram.isReady()&&he.delete(Oe)})),he.size!==0?setTimeout(Ae,10):de(C)}ce.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)}))};let ai=null;function di(){bi.stop()}function ui(){bi.start()}let bi=new Wh;function Ss(C,j,se,he){if(C.visible===!1)return;if(C.layers.test(j.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(j);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||w.intersectsSprite(C)){he&&z.setFromMatrixPosition(C.matrixWorld).applyMatrix4(N);let Ae=Be.update(C),Oe=C.material;Oe.visible&&y.push(C,Ae,Oe,se,z.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||w.intersectsObject(C))){let Ae=Be.update(C),Oe=C.material;if(he&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),z.copy(C.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),z.copy(Ae.boundingSphere.center)),z.applyMatrix4(C.matrixWorld).applyMatrix4(N)),Array.isArray(Oe)){let Ge=Ae.groups;for(let Ve=0,je=Ge.length;Ve<je;Ve++){let Ye=Ge[Ve],Ze=Oe[Ye.materialIndex];Ze&&Ze.visible&&y.push(C,Ae,Ze,se,z.z,Ye)}}else Oe.visible&&y.push(C,Ae,Oe,se,z.z,null)}}let de=C.children;for(let Ae=0,Oe=de.length;Ae<Oe;Ae++)Ss(de[Ae],j,se,he)}function Ts(C,j,se,he){let de=C.opaque,Ae=C.transmissive,Oe=C.transparent;f.setupLightsView(se),A===!0&&ue.setGlobalState(v.clippingPlanes,se),Ae.length>0&&(function(Ge,Ve,je,Ye){if((je.isScene===!0?je.overrideMaterial:null)!==null)return;let pt=ee.isWebGL2;ne===null&&(ne=new Wi(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")?Ws:Sn,minFilter:qr,samples:pt?4:0})),v.getDrawingBufferSize(ie),pt?ne.setSize(ie.x,ie.y):ne.setSize(ta(ie.x),ta(ie.y));let pi=v.getRenderTarget();v.setRenderTarget(ne),v.getClearColor(U),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear();let Hi=v.toneMapping;v.toneMapping=sn,Q(Ge,je,Ye),te.updateMultisampleRenderTarget(ne),te.updateRenderTargetMipmap(ne);let fn=!1;for(let ft=0,Rt=Ve.length;ft<Rt;ft++){let oi=Ve[ft],Yt=oi.object,Je=oi.geometry,Qe=oi.material,Rs=oi.group;if(Qe.side===2&&Yt.layers.test(Ye.layers)){let za=Qe.side;Qe.side=Gt,Qe.needsUpdate=!0,fe(Yt,je,Ye,Je,Qe,Rs),Qe.side=za,Qe.needsUpdate=!0,fn=!0}}fn===!0&&(te.updateMultisampleRenderTarget(ne),te.updateRenderTargetMipmap(ne)),v.setRenderTarget(pi),v.setClearColor(U,H),v.toneMapping=Hi})(de,Ae,j,se),he&&S.viewport(D.copy(he)),de.length>0&&Q(de,j,se),Ae.length>0&&Q(Ae,j,se),Oe.length>0&&Q(Oe,j,se),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function Q(C,j,se){let he=j.isScene===!0?j.overrideMaterial:null;for(let de=0,Ae=C.length;de<Ae;de++){let Oe=C[de],Ge=Oe.object,Ve=Oe.geometry,je=he===null?Oe.material:he,Ye=Oe.group;Ge.layers.test(se.layers)&&fe(Ge,j,se,Ve,je,Ye)}}function fe(C,j,se,he,de,Ae){C.onBeforeRender(v,j,se,he,de,Ae),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),de.onBeforeRender(v,j,se,he,C,Ae),de.transparent===!0&&de.side===2&&de.forceSinglePass===!1?(de.side=Gt,de.needsUpdate=!0,v.renderBufferDirect(se,j,he,de,C,Ae),de.side=an,de.needsUpdate=!0,v.renderBufferDirect(se,j,he,de,C,Ae),de.side=2):v.renderBufferDirect(se,j,he,de,C,Ae),C.onAfterRender(v,j,se,he,de,Ae)}function le(C,j,se){j.isScene!==!0&&(j=W);let he=Y.get(C),de=f.state.lights,Ae=f.state.shadowsArray,Oe=de.state.version,Ge=Pe.getParameters(C,de.state,Ae,j,se),Ve=Pe.getProgramCacheKey(Ge),je=he.programs;he.environment=C.isMeshStandardMaterial?j.environment:null,he.fog=j.fog,he.envMap=(C.isMeshStandardMaterial?we:ye).get(C.envMap||he.environment),je===void 0&&(C.addEventListener("dispose",Tt),je=new Map,he.programs=je);let Ye=je.get(Ve);if(Ye!==void 0){if(he.currentProgram===Ye&&he.lightsStateVersion===Oe)return Xe(C,Ge),Ye}else Ge.uniforms=Pe.getUniforms(C),C.onBuild(se,Ge,v),C.onBeforeCompile(Ge,v),Ye=Pe.acquireProgram(Ge,Ve),je.set(Ve,Ye),he.uniforms=Ge.uniforms;let Ze=he.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(Ze.clippingPlanes=ue.uniform),Xe(C,Ge),he.needsLights=(function(pt){return pt.isMeshLambertMaterial||pt.isMeshToonMaterial||pt.isMeshPhongMaterial||pt.isMeshStandardMaterial||pt.isShadowMaterial||pt.isShaderMaterial&&pt.lights===!0})(C),he.lightsStateVersion=Oe,he.needsLights&&(Ze.ambientLightColor.value=de.state.ambient,Ze.lightProbe.value=de.state.probe,Ze.directionalLights.value=de.state.directional,Ze.directionalLightShadows.value=de.state.directionalShadow,Ze.spotLights.value=de.state.spot,Ze.spotLightShadows.value=de.state.spotShadow,Ze.rectAreaLights.value=de.state.rectArea,Ze.ltc_1.value=de.state.rectAreaLTC1,Ze.ltc_2.value=de.state.rectAreaLTC2,Ze.pointLights.value=de.state.point,Ze.pointLightShadows.value=de.state.pointShadow,Ze.hemisphereLights.value=de.state.hemi,Ze.directionalShadowMap.value=de.state.directionalShadowMap,Ze.directionalShadowMatrix.value=de.state.directionalShadowMatrix,Ze.spotShadowMap.value=de.state.spotShadowMap,Ze.spotLightMatrix.value=de.state.spotLightMatrix,Ze.spotLightMap.value=de.state.spotLightMap,Ze.pointShadowMap.value=de.state.pointShadowMap,Ze.pointShadowMatrix.value=de.state.pointShadowMatrix),he.currentProgram=Ye,he.uniformsList=null,Ye}function Ue(C){if(C.uniformsList===null){let j=C.currentProgram.getUniforms();C.uniformsList=cs.seqWithValue(j.seq,C.uniforms)}return C.uniformsList}function Xe(C,j){let se=Y.get(C);se.outputColorSpace=j.outputColorSpace,se.batching=j.batching,se.instancing=j.instancing,se.instancingColor=j.instancingColor,se.skinning=j.skinning,se.morphTargets=j.morphTargets,se.morphNormals=j.morphNormals,se.morphColors=j.morphColors,se.morphTargetsCount=j.morphTargetsCount,se.numClippingPlanes=j.numClippingPlanes,se.numIntersection=j.numClipIntersection,se.vertexAlphas=j.vertexAlphas,se.vertexTangents=j.vertexTangents,se.toneMapping=j.toneMapping}bi.setAnimationLoop((function(C){ai&&ai(C)})),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(C){ai=C,lt.setAnimationLoop(C),C===null?bi.stop():bi.start()},lt.addEventListener("sessionstart",di),lt.addEventListener("sessionend",ui),this.render=function(C,j){if(j!==void 0&&j.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(x===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(j),j=lt.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,j,b),f=Re.get(C,g.length),f.init(),g.push(f),N.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),w.setFromProjectionMatrix(N),F=this.localClippingEnabled,A=ue.init(this.clippingPlanes,F),y=ve.get(C,_.length),y.init(),_.push(y),Ss(C,j,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(O,k),this.info.render.frame++,A===!0&&ue.beginShadows();let se=f.state.shadowsArray;if(xe.render(se,C,j),A===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset(),Me.render(y,C),f.setupLights(v._useLegacyLights),j.isArrayCamera){let he=j.cameras;for(let de=0,Ae=he.length;de<Ae;de++){let Oe=he[de];Ts(y,C,Oe,Oe.viewport)}}else Ts(y,C,j);b!==null&&(te.updateMultisampleRenderTarget(b),te.updateRenderTargetMipmap(b)),C.isScene===!0&&C.onAfterRender(v,C,j),He.resetDefaultState(),T=-1,I=null,g.pop(),f=g.length>0?g[g.length-1]:null,_.pop(),y=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(C,j,se){Y.get(C.texture).__webglTexture=j,Y.get(C.depthTexture).__webglTexture=se;let he=Y.get(C);he.__hasExternalTextures=!0,he.__hasExternalTextures&&(he.__autoAllocateDepthBuffer=se===void 0,he.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),he.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,j){let se=Y.get(C);se.__webglFramebuffer=j,se.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(C,j=0,se=0){b=C,M=j,E=se;let he=!0,de=null,Ae=!1,Oe=!1;if(C){let Ge=Y.get(C);Ge.__useDefaultFramebuffer!==void 0?(S.bindFramebuffer(K.FRAMEBUFFER,null),he=!1):Ge.__webglFramebuffer===void 0?te.setupRenderTarget(C):Ge.__hasExternalTextures&&te.rebindTextures(C,Y.get(C.texture).__webglTexture,Y.get(C.depthTexture).__webglTexture);let Ve=C.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Oe=!0);let je=Y.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(de=Array.isArray(je[j])?je[j][se]:je[j],Ae=!0):de=ee.isWebGL2&&C.samples>0&&te.useMultisampledRTT(C)===!1?Y.get(C).__webglMultisampledFramebuffer:Array.isArray(je)?je[se]:je,D.copy(C.viewport),V.copy(C.scissor),L=C.scissorTest}else D.copy(G).multiplyScalar($).floor(),V.copy(Z).multiplyScalar($).floor(),L=_e;if(S.bindFramebuffer(K.FRAMEBUFFER,de)&&ee.drawBuffers&&he&&S.drawBuffers(C,de),S.viewport(D),S.scissor(V),S.setScissorTest(L),Ae){let Ge=Y.get(C.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ge.__webglTexture,se)}else if(Oe){let Ge=Y.get(C.texture),Ve=j||0;K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ge.__webglTexture,se||0,Ve)}T=-1},this.readRenderTargetPixels=function(C,j,se,he,de,Ae,Oe){if(!C||!C.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=Y.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ge=Ge[Oe]),Ge){S.bindFramebuffer(K.FRAMEBUFFER,Ge);try{let Ve=C.texture,je=Ve.format,Ye=Ve.type;if(je!==Ti&&Ee.convert(je)!==K.getParameter(K.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Ze=Ye===Ws&&(ce.has("EXT_color_buffer_half_float")||ee.isWebGL2&&ce.has("EXT_color_buffer_float"));if(!(Ye===Sn||Ee.convert(Ye)===K.getParameter(K.IMPLEMENTATION_COLOR_READ_TYPE)||Ye===tn&&(ee.isWebGL2||ce.has("OES_texture_float")||ce.has("WEBGL_color_buffer_float"))||Ze))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");j>=0&&j<=C.width-he&&se>=0&&se<=C.height-de&&K.readPixels(j,se,he,de,Ee.convert(je),Ee.convert(Ye),Ae)}finally{let Ve=b!==null?Y.get(b).__webglFramebuffer:null;S.bindFramebuffer(K.FRAMEBUFFER,Ve)}}},this.copyFramebufferToTexture=function(C,j,se=0){let he=Math.pow(2,-se),de=Math.floor(j.image.width*he),Ae=Math.floor(j.image.height*he);te.setTexture2D(j,0),K.copyTexSubImage2D(K.TEXTURE_2D,se,0,0,C.x,C.y,de,Ae),S.unbindTexture()},this.copyTextureToTexture=function(C,j,se,he=0){let de=j.image.width,Ae=j.image.height,Oe=Ee.convert(se.format),Ge=Ee.convert(se.type);te.setTexture2D(se,0),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,se.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,se.unpackAlignment),j.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,he,C.x,C.y,de,Ae,Oe,Ge,j.image.data):j.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,he,C.x,C.y,j.mipmaps[0].width,j.mipmaps[0].height,Oe,j.mipmaps[0].data):K.texSubImage2D(K.TEXTURE_2D,he,C.x,C.y,Oe,Ge,j.image),he===0&&se.generateMipmaps&&K.generateMipmap(K.TEXTURE_2D),S.unbindTexture()},this.copyTextureToTexture3D=function(C,j,se,he,de=0){if(v.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let Ae=C.max.x-C.min.x+1,Oe=C.max.y-C.min.y+1,Ge=C.max.z-C.min.z+1,Ve=Ee.convert(he.format),je=Ee.convert(he.type),Ye;if(he.isData3DTexture)te.setTexture3D(he,0),Ye=K.TEXTURE_3D;else{if(!he.isDataArrayTexture&&!he.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");te.setTexture2DArray(he,0),Ye=K.TEXTURE_2D_ARRAY}K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,he.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,he.unpackAlignment);let Ze=K.getParameter(K.UNPACK_ROW_LENGTH),pt=K.getParameter(K.UNPACK_IMAGE_HEIGHT),pi=K.getParameter(K.UNPACK_SKIP_PIXELS),Hi=K.getParameter(K.UNPACK_SKIP_ROWS),fn=K.getParameter(K.UNPACK_SKIP_IMAGES),ft=se.isCompressedTexture?se.mipmaps[de]:se.image;K.pixelStorei(K.UNPACK_ROW_LENGTH,ft.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,ft.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,C.min.x),K.pixelStorei(K.UNPACK_SKIP_ROWS,C.min.y),K.pixelStorei(K.UNPACK_SKIP_IMAGES,C.min.z),se.isDataTexture||se.isData3DTexture?K.texSubImage3D(Ye,de,j.x,j.y,j.z,Ae,Oe,Ge,Ve,je,ft.data):se.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),K.compressedTexSubImage3D(Ye,de,j.x,j.y,j.z,Ae,Oe,Ge,Ve,ft.data)):K.texSubImage3D(Ye,de,j.x,j.y,j.z,Ae,Oe,Ge,Ve,je,ft),K.pixelStorei(K.UNPACK_ROW_LENGTH,Ze),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,pt),K.pixelStorei(K.UNPACK_SKIP_PIXELS,pi),K.pixelStorei(K.UNPACK_SKIP_ROWS,Hi),K.pixelStorei(K.UNPACK_SKIP_IMAGES,fn),de===0&&he.generateMipmaps&&K.generateMipmap(Ye),S.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?te.setTextureCube(C,0):C.isData3DTexture?te.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?te.setTexture2DArray(C,0):te.setTexture2D(C,0),S.unbindTexture()},this.resetState=function(){M=0,E=0,b=null,S.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ps}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Nl?"display-p3":"srgb",t.unpackColorSpace=at.workingColorSpace===Ua?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===_t?An:Gh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===An?_t:Vi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},el=class extends qs{};el.prototype.isWebGL1Renderer=!0;var pa=class s{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fa=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},tl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=No,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Wt=new P,ma=class s{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ai(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ai(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ai(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ai(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),n=rt(n,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ys=class extends xi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},is,Us=new P,ns=new P,ss=new P,rs=new ge,Hs=new ge,Zh=new $e,Hr=new P,Ns=new P,Nr=new P,ch=new ge,Mo=new ge,hh=new ge,ga=class extends Dt{constructor(e=new Ys){if(super(),this.isSprite=!0,this.type="Sprite",is===void 0){is=new st;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new tl(t,5);is.setIndex([0,1,2,0,2,3]),is.setAttribute("position",new ma(i,3,0,!1)),is.setAttribute("uv",new ma(i,2,3,!1))}this.geometry=is,this.material=e,this.center=new ge(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ns.setFromMatrixScale(this.matrixWorld),Zh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-ss.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;Br(Hr.set(-.5,-.5,0),ss,a,ns,n,r),Br(Ns.set(.5,-.5,0),ss,a,ns,n,r),Br(Nr.set(.5,.5,0),ss,a,ns,n,r),ch.set(0,0),Mo.set(1,0),hh.set(1,1);let o=e.ray.intersectTriangle(Hr,Ns,Nr,!1,Us);if(o===null&&(Br(Ns.set(-.5,.5,0),ss,a,ns,n,r),Mo.set(0,1),o=e.ray.intersectTriangle(Hr,Nr,Ns,!1,Us),o===null))return;let c=e.ray.origin.distanceTo(Us);c<e.near||c>e.far||t.push({distance:c,point:Us.clone(),uv:nn.getInterpolation(Us,Hr,Ns,Nr,ch,Mo,hh,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Br(s,e,t,i,n,r){rs.subVectors(s,t).addScalar(.5).multiply(i),n!==void 0?(Hs.x=r*rs.x-n*rs.y,Hs.y=n*rs.x+r*rs.y):Hs.copy(rs),s.copy(e),s.x+=Hs.x,s.y+=Hs.y,s.applyMatrix4(Zh)}var rf=new P,af=new P;var of=new P,lf=new ct,cf=new ct,hf=new P,df=new $e,uf=new P,pf=new Ii,ff=new $e,mf=new Xi;var ya=class extends ii{constructor(e=null,t=1,i=1,n,r,a,o,c,l=1003,h=1003,d,u){super(null,a,o,c,l,h,n,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gf=new $e,yf=new $e;var vf=new $e,_f=new $e;var xf=new Li,Ef=new $e,Mf=new R,bf=new Ii;var il=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,n=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let r=i[this.index];n.push(r),this.index++,r.start=e.start,r.count=e.count,r.z=t}reset(){this.list.length=0,this.index=0}};var wf=new $e,Sf=new $e,Tf=new $e,Rf=new $e,Af=new ms,Cf=new Li,Pf=new Ii,Lf=new P,If=new il,Df=new R;var va=class extends xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},dh=new P,uh=new P,ph=new $e,bo=new Xi,Or=new Ii,nl=class extends Dt{constructor(e=new st,t=new va){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)dh.fromBufferAttribute(t,n-1),uh.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=dh.distanceTo(uh);e.setAttribute("lineDistance",new Ne(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Or.copy(i.boundingSphere),Or.applyMatrix4(n),Or.radius+=r,e.ray.intersectsSphere(Or)===!1)return;ph.copy(n).invert(),bo.copy(e.ray).applyMatrix4(ph);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new P,h=new P,d=new P,u=new P,p=this.isLineSegments?2:1,m=i.index,y=i.attributes.position;if(m!==null)for(let f=Math.max(0,a.start),_=Math.min(m.count,a.start+a.count)-1;f<_;f+=p){let g=m.getX(f),v=m.getX(f+1);if(l.fromBufferAttribute(y,g),h.fromBufferAttribute(y,v),bo.distanceSqToSegment(l,h,u,d)>c)continue;u.applyMatrix4(this.matrixWorld);let x=e.ray.origin.distanceTo(u);x<e.near||x>e.far||t.push({distance:x,point:d.clone().applyMatrix4(this.matrixWorld),index:f,face:null,faceIndex:null,object:this})}else for(let f=Math.max(0,a.start),_=Math.min(y.count,a.start+a.count)-1;f<_;f+=p){if(l.fromBufferAttribute(y,f),h.fromBufferAttribute(y,f+1),bo.distanceSqToSegment(l,h,u,d)>c)continue;u.applyMatrix4(this.matrixWorld);let g=e.ray.origin.distanceTo(u);g<e.near||g>e.far||t.push({distance:g,point:d.clone().applyMatrix4(this.matrixWorld),index:f,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}},fh=new P,mh=new P,sl=class extends nl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)fh.fromBufferAttribute(t,n),mh.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+fh.distanceTo(mh);e.setAttribute("lineDistance",new Ne(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ln=class extends xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gh=new $e,rl=new Xi,kr=new Ii,Gr=new P,Cn=class extends Dt{constructor(e=new st,t=new ln){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kr.copy(i.boundingSphere),kr.applyMatrix4(n),kr.radius+=r,e.ray.intersectsSphere(kr)===!1)return;gh.copy(n).invert(),rl.copy(e.ray).applyMatrix4(gh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,h=i.attributes.position;if(l!==null)for(let d=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);d<u;d++){let p=l.getX(d);Gr.fromBufferAttribute(h,p),yh(Gr,p,c,n,e,t,this)}else for(let d=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);d<u;d++)Gr.fromBufferAttribute(h,d),yh(Gr,d,c,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function yh(s,e,t,i,n,r,a){let o=rl.distanceSqToPoint(s);if(o<t){let c=new P;rl.closestPointToPoint(s,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,object:a})}}var Pn=class extends ii{constructor(e,t,i,n,r,a,o,c,l){super(e,t,i,n,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(n),t.push(r),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,r=i.length,a;a=t||e*i[r-1];let o,c=0,l=r-1;for(;c<=l;)if(n=Math.floor(c+(l-c)/2),o=i[n]-a,o<0)c=n+1;else{if(!(o>0)){l=n;break}l=n-1}if(n=l,i[n]===a)return n/(r-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),c=t||(a.isVector2?new ge:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new P,n=[],r=[],a=[],o=new P,c=new $e;for(let p=0;p<=e;p++){let m=p/e;n[p]=this.getTangentAt(m,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(bt(n[p-1].dot(n[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,m))}a[p].crossVectors(n[p],r[p])}if(t===!0){let p=Math.acos(bt(r[0].dot(r[e]),-1,1));p/=e,n[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(n[m],p*m)),a[m].crossVectors(n[m],r[m])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Zs=class extends hi{constructor(e=0,t=0,i=1,n=1,r=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let i=t||new ge,n=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(r=a?0:n),this.aClockwise!==!0||a||(r===n?r=-n:r-=n);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*d+this.aX,l=u*d+p*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},al=class extends Zs{constructor(e,t,i,n,r,a){super(e,t,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ol(){let s=0,e=0,t=0,i=0;function n(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){n(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,p*=h,n(a,o,u,p)},calc:function(r){let a=r*r;return s+e*r+t*a+i*(a*r)}}}var Fr=new P,wo=new Ol,So=new Ol,To=new Ol,ol=class extends hi{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new P){let i=t,n=this.points,r=n.length,a=(r-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:h===0&&l===r-1&&(l=r-2,h=1),this.closed||l>0?o=n[(l-1)%r]:(Fr.subVectors(n[0],n[1]).add(n[0]),o=Fr);let d=n[l%r],u=n[(l+1)%r];if(this.closed||l+2<r?c=n[(l+2)%r]:(Fr.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=Fr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(c),p);y<1e-4&&(y=1),m<1e-4&&(m=y),f<1e-4&&(f=y),wo.initNonuniformCatmullRom(o.x,d.x,u.x,c.x,m,y,f),So.initNonuniformCatmullRom(o.y,d.y,u.y,c.y,m,y,f),To.initNonuniformCatmullRom(o.z,d.z,u.z,c.z,m,y,f)}else this.curveType==="catmullrom"&&(wo.initCatmullRom(o.x,d.x,u.x,c.x,this.tension),So.initCatmullRom(o.y,d.y,u.y,c.y,this.tension),To.initCatmullRom(o.z,d.z,u.z,c.z,this.tension));return i.set(wo.calc(h),So.calc(h),To.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new P().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vh(s,e,t,i,n){let r=.5*(i-e),a=.5*(n-t),o=s*s;return(2*t-2*i+r+a)*(s*o)+(-3*t+3*i-2*r-a)*o+r*s+t}function Fs(s,e,t,i){return(function(n,r){let a=1-n;return a*a*r})(s,e)+(function(n,r){return 2*(1-n)*n*r})(s,t)+(function(n,r){return n*n*r})(s,i)}function zs(s,e,t,i,n){return(function(r,a){let o=1-r;return o*o*o*a})(s,e)+(function(r,a){let o=1-r;return 3*o*o*r*a})(s,t)+(function(r,a){return 3*(1-r)*r*r*a})(s,i)+(function(r,a){return r*r*r*a})(s,n)}var _a=class extends hi{constructor(e=new ge,t=new ge,i=new ge,n=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ge){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(zs(e,n.x,r.x,a.x,o.x),zs(e,n.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends hi{constructor(e=new P,t=new P,i=new P,n=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new P){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(zs(e,n.x,r.x,a.x,o.x),zs(e,n.y,r.y,a.y,o.y),zs(e,n.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xa=class extends hi{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends hi{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends hi{constructor(e=new ge,t=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ge){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(Fs(e,n.x,r.x,a.x),Fs(e,n.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends hi{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(Fs(e,n.x,r.x,a.x),Fs(e,n.y,r.y,a.y),Fs(e,n.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let i=t,n=this.points,r=(n.length-1)*e,a=Math.floor(r),o=r-a,c=n[a===0?a:a-1],l=n[a],h=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(vh(o,c.x,l.x,h.x,d.x),vh(o,c.y,l.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new ge().fromArray(n))}return this}},wa=Object.freeze({__proto__:null,ArcCurve:al,CatmullRomCurve3:ol,CubicBezierCurve:_a,CubicBezierCurve3:ll,EllipseCurve:Zs,LineCurve:xa,LineCurve3:cl,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:Ma,SplineCurve:ba}),hl=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wa[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new wa[n.type]().fromJSON(n))}return this}},Js=class extends hl{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new xa(this.currentPoint.clone(),new ge(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let r=new Ea(this.currentPoint.clone(),new ge(e,t),new ge(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,r,a){let o=new _a(this.currentPoint.clone(),new ge(e,t),new ge(i,n),new ge(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ba(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,n,r,a),this}absarc(e,t,i,n,r,a){return this.absellipse(e,t,i,i,n,r,a),this}ellipse(e,t,i,n,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,n,r,a,o,c),this}absellipse(e,t,i,n,r,a,o,c){let l=new Zs(e,t,i,n,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Sa=class s extends st{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=bt(n,0,2*Math.PI);let r=[],a=[],o=[],c=[],l=[],h=1/t,d=new P,u=new ge,p=new P,m=new P,y=new P,f=0,_=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:f=e[g+1].x-e[g].x,_=e[g+1].y-e[g].y,p.x=1*_,p.y=-f,p.z=0*_,y.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:f=e[g+1].x-e[g].x,_=e[g+1].y-e[g].y,p.x=1*_,p.y=-f,p.z=0*_,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),c.push(p.x,p.y,p.z),y.copy(m)}for(let g=0;g<=t;g++){let v=i+g*h*n,x=Math.sin(v),M=Math.cos(v);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*x,d.y=e[E].y,d.z=e[E].x*M,a.push(d.x,d.y,d.z),u.x=g/t,u.y=E/(e.length-1),o.push(u.x,u.y);let b=c[3*E+0]*x,T=c[3*E+1],I=c[3*E+0]*M;l.push(b,T,I)}}for(let g=0;g<t;g++)for(let v=0;v<e.length-1;v++){let x=v+g*e.length,M=x,E=x+e.length,b=x+e.length+1,T=x+1;r.push(M,E,T),r.push(b,T,E)}this.setIndex(r),this.setAttribute("position",new Ne(a,3)),this.setAttribute("uv",new Ne(o,2)),this.setAttribute("normal",new Ne(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Ks=class s extends Sa{constructor(e=1,t=1,i=4,n=8){let r=new Js;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,.5*Math.PI),super(r.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},dl=class s extends st{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new P,h=new ge;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*n;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(o,3)),this.setAttribute("uv",new Ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ce=class s extends st{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let h=[],d=[],u=[],p=[],m=0,y=[],f=i/2,_=0;function g(v){let x=m,M=new ge,E=new P,b=0,T=v===!0?e:t,I=v===!0?1:-1;for(let V=1;V<=n;V++)d.push(0,f*I,0),u.push(0,I,0),p.push(.5,.5),m++;let D=m;for(let V=0;V<=n;V++){let L=V/n*c+o,U=Math.cos(L),H=Math.sin(L);E.x=T*H,E.y=f*I,E.z=T*U,d.push(E.x,E.y,E.z),u.push(0,I,0),M.x=.5*U+.5,M.y=.5*H*I+.5,p.push(M.x,M.y),m++}for(let V=0;V<n;V++){let L=x+V,U=D+V;v===!0?h.push(U,U+1,L):h.push(U+1,U,L),b+=3}l.addGroup(_,b,v===!0?1:2),_+=b}(function(){let v=new P,x=new P,M=0,E=(t-e)/i;for(let b=0;b<=r;b++){let T=[],I=b/r,D=I*(t-e)+e;for(let V=0;V<=n;V++){let L=V/n,U=L*c+o,H=Math.sin(U),X=Math.cos(U);x.x=D*H,x.y=-I*i+f,x.z=D*X,d.push(x.x,x.y,x.z),v.set(H,E,X).normalize(),u.push(v.x,v.y,v.z),p.push(L,1-I),T.push(m++)}y.push(T)}for(let b=0;b<n;b++)for(let T=0;T<r;T++){let I=y[T][b],D=y[T+1][b],V=y[T+1][b+1],L=y[T][b+1];h.push(I,D,L),h.push(D,V,L),M+=6}l.addGroup(_,M,0),_+=M})(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gt=class s extends Ce{constructor(e=1,t=1,i=32,n=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ln=class s extends st{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let r=[],a=[];function o(u,p,m,y){let f=y+1,_=[];for(let g=0;g<=f;g++){_[g]=[];let v=u.clone().lerp(m,g/f),x=p.clone().lerp(m,g/f),M=f-g;for(let E=0;E<=M;E++)_[g][E]=E===0&&g===f?v:v.clone().lerp(x,E/M)}for(let g=0;g<f;g++)for(let v=0;v<2*(f-g)-1;v++){let x=Math.floor(v/2);v%2==0?(c(_[g][x+1]),c(_[g+1][x]),c(_[g][x])):(c(_[g][x+1]),c(_[g+1][x+1]),c(_[g+1][x]))}}function c(u){r.push(u.x,u.y,u.z)}function l(u,p){let m=3*u;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(u,p,m,y){y<0&&u.x===1&&(a[p]=u.x-1),m.x===0&&m.z===0&&(a[p]=y/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new P,m=new P,y=new P;for(let f=0;f<t.length;f+=3)l(t[f+0],p),l(t[f+1],m),l(t[f+2],y),o(p,m,y,u)})(n),(function(u){let p=new P;for(let m=0;m<r.length;m+=3)p.x=r[m+0],p.y=r[m+1],p.z=r[m+2],p.normalize().multiplyScalar(u),r[m+0]=p.x,r[m+1]=p.y,r[m+2]=p.z})(i),(function(){let u=new P;for(let m=0;m<r.length;m+=3){u.x=r[m+0],u.y=r[m+1],u.z=r[m+2];let y=d(u)/2/Math.PI+.5,f=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(y,1-f)}var p;(function(){let m=new P,y=new P,f=new P,_=new P,g=new ge,v=new ge,x=new ge;for(let M=0,E=0;M<r.length;M+=9,E+=6){m.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),f.set(r[M+6],r[M+7],r[M+8]),g.set(a[E+0],a[E+1]),v.set(a[E+2],a[E+3]),x.set(a[E+4],a[E+5]),_.copy(m).add(y).add(f).divideScalar(3);let b=d(_);h(g,E+0,m,b),h(v,E+2,y,b),h(x,E+4,f,b)}})(),(function(){for(let m=0;m<a.length;m+=6){let y=a[m+0],f=a[m+2],_=a[m+4],g=Math.max(y,f,_),v=Math.min(y,f,_);g>.9&&v<.1&&(y<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),_<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(r.slice(),3)),this.setAttribute("uv",new Ne(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Ut=class s extends Ln{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},zr=new P,Vr=new P,Ro=new P,Wr=new nn,ul=class extends st{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),r=Math.cos(os*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:y,b:f,c:_}=Wr;if(y.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),_.fromBufferAttribute(o,l[2]),Wr.getNormal(Ro),d[0]=`${Math.round(y.x*n)},${Math.round(y.y*n)},${Math.round(y.z*n)}`,d[1]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,d[2]=`${Math.round(_.x*n)},${Math.round(_.y*n)},${Math.round(_.z*n)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let g=0;g<3;g++){let v=(g+1)%3,x=d[g],M=d[v],E=Wr[h[g]],b=Wr[h[v]],T=`${x}_${M}`,I=`${M}_${x}`;I in u&&u[I]?(Ro.dot(u[I].normal)<=r&&(p.push(E.x,E.y,E.z),p.push(b.x,b.y,b.z)),u[I]=null):T in u||(u[T]={index0:l[g],index1:l[v],normal:Ro.clone()})}}for(let m in u)if(u[m]){let{index0:y,index1:f}=u[m];zr.fromBufferAttribute(o,y),Vr.fromBufferAttribute(o,f),p.push(zr.x,zr.y,zr.z),p.push(Vr.x,Vr.y,Vr.z)}this.setAttribute("position",new Ne(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},$i=class extends Js{constructor(e){super(e),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new Js().fromJSON(n))}return this}},_p=function(s,e,t=2){let i=e&&e.length,n=i?e[0]*t:s.length,r=_h(s,0,n,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,d,u,p;if(i&&(r=(function(m,y,f,_){let g=[],v,x,M,E,b;for(v=0,x=y.length;v<x;v++)M=y[v]*_,E=v<x-1?y[v+1]*_:m.length,b=_h(m,M,E,_,!1),b===b.next&&(b.steiner=!0),g.push(Rp(b));for(g.sort(wp),v=0;v<g.length;v++)f=Sp(g[v],f);return f})(s,e,r,t)),s.length>80*t){o=l=s[0],c=h=s[1];for(let m=t;m<n;m+=t)d=s[m],u=s[m+1],d<o&&(o=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return Qs(r,a,t,o,c,p,0),a};function _h(s,e,t,i,n){let r,a;if(n===(function(o,c,l,h){let d=0;for(let u=c,p=l-h;u<l;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d})(s,e,t,i)>0)for(r=e;r<t;r+=i)a=xh(r,s[r],s[r+1],a);else for(r=t-i;r>=e;r-=i)a=xh(r,s[r],s[r+1],a);return a&&Na(a,a.next)&&(tr(a),a=a.next),a}function In(s,e){if(!s)return s;e||(e=s);let t,i=s;do if(t=!1,i.steiner||!Na(i,i.next)&&mt(i.prev,i,i.next)!==0)i=i.next;else{if(tr(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Qs(s,e,t,i,n,r,a){if(!s)return;!a&&r&&(function(h,d,u,p){let m=h;do m.z===0&&(m.z=pl(m.x,m.y,d,u,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(y){let f,_,g,v,x,M,E,b,T=1;do{for(_=y,y=null,x=null,M=0;_;){for(M++,g=_,E=0,f=0;f<T&&(E++,g=g.nextZ,g);f++);for(b=T;E>0||b>0&&g;)E!==0&&(b===0||!g||_.z<=g.z)?(v=_,_=_.nextZ,E--):(v=g,g=g.nextZ,b--),x?x.nextZ=v:y=v,v.prevZ=x,x=v;_=g}x.nextZ=null,T*=2}while(M>1)})(m)})(s,i,n,r);let o,c,l=s;for(;s.prev!==s.next;)if(o=s.prev,c=s.next,r?Ep(s,i,n,r):xp(s))e.push(o.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),tr(s),s=c.next,l=c.next;else if((s=c)===l){a?a===1?Qs(s=Mp(In(s),e,t),e,t,i,n,r,2):a===2&&bp(s,e,t,i,n,r):Qs(In(s),e,t,i,n,r,1);break}}function xp(s){let e=s.prev,t=s,i=s.next;if(mt(e,t,i)>=0)return!1;let n=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=n<r?n<a?n:a:r<a?r:a,d=o<c?o<l?o:l:c<l?c:l,u=n>r?n>a?n:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=p&&as(n,o,r,c,a,l,m.x,m.y)&&mt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ep(s,e,t,i){let n=s.prev,r=s,a=s.next;if(mt(n,r,a)>=0)return!1;let o=n.x,c=r.x,l=a.x,h=n.y,d=r.y,u=a.y,p=o<c?o<l?o:l:c<l?c:l,m=h<d?h<u?h:u:d<u?d:u,y=o>c?o>l?o:l:c>l?c:l,f=h>d?h>u?h:u:d>u?d:u,_=pl(p,m,e,t,i),g=pl(y,f,e,t,i),v=s.prevZ,x=s.nextZ;for(;v&&v.z>=_&&x&&x.z<=g;){if(v.x>=p&&v.x<=y&&v.y>=m&&v.y<=f&&v!==n&&v!==a&&as(o,h,c,d,l,u,v.x,v.y)&&mt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=p&&x.x<=y&&x.y>=m&&x.y<=f&&x!==n&&x!==a&&as(o,h,c,d,l,u,x.x,x.y)&&mt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=_;){if(v.x>=p&&v.x<=y&&v.y>=m&&v.y<=f&&v!==n&&v!==a&&as(o,h,c,d,l,u,v.x,v.y)&&mt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=g;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=f&&x!==n&&x!==a&&as(o,h,c,d,l,u,x.x,x.y)&&mt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Mp(s,e,t){let i=s;do{let n=i.prev,r=i.next.next;!Na(n,r)&&Jh(n,i,i.next,r)&&er(n,r)&&er(r,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),tr(i),tr(i.next),i=s=r),i=i.next}while(i!==s);return In(i)}function bp(s,e,t,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ap(a,o)){let c=Kh(a,o);return a=In(a,a.next),c=In(c,c.next),Qs(a,e,t,i,n,r,0),void Qs(c,e,t,i,n,r,0)}o=o.next}a=a.next}while(a!==s)}function wp(s,e){return s.x-e.x}function Sp(s,e){let t=(function(n,r){let a,o=r,c=-1/0,l=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=l&&f>c&&(c=f,a=o.x<o.next.x?o:o.next,f===l))return a}o=o.next}while(o!==r);if(!a)return null;let d=a,u=a.x,p=a.y,m,y=1/0;o=a;do l>=o.x&&o.x>=u&&l!==o.x&&as(h<p?l:c,h,u,p,h<p?c:l,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(l-o.x),er(o,n)&&(m<y||m===y&&(o.x>a.x||o.x===a.x&&Tp(a,o)))&&(a=o,y=m)),o=o.next;while(o!==d);return a})(s,e);if(!t)return e;let i=Kh(t,s);return In(i,i.next),In(t,t.next)}function Tp(s,e){return mt(s.prev,s,e.prev)<0&&mt(e.next,s,s.next)<0}function pl(s,e,t,i,n){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-t)*n|0)|s<<8))|s<<4))|s<<2))|s<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Rp(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function as(s,e,t,i,n,r,a,o){return(n-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(n-a)*(i-o)}function Ap(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&Jh(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(s,e)&&(er(s,e)&&er(e,s)&&(function(t,i){let n=t,r=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==t);return r})(s,e)&&(mt(s.prev,s,e.prev)||mt(s,e.prev,e))||Na(s,e)&&mt(s.prev,s,s.next)>0&&mt(e.prev,e,e.next)>0)}function mt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Na(s,e){return s.x===e.x&&s.y===e.y}function Jh(s,e,t,i){let n=jr(mt(s,e,t)),r=jr(mt(s,e,i)),a=jr(mt(t,i,s)),o=jr(mt(t,i,e));return n!==r&&a!==o||!(n!==0||!Xr(s,t,e))||!(r!==0||!Xr(s,i,e))||!(a!==0||!Xr(t,s,i))||!(o!==0||!Xr(t,e,i))}function Xr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function jr(s){return s>0?1:s<0?-1:0}function er(s,e){return mt(s.prev,s,s.next)<0?mt(s,e,s.next)>=0&&mt(s,s.prev,e)>=0:mt(s,e,s.prev)<0||mt(s,s.next,e)<0}function Kh(s,e){let t=new fl(s.i,s.x,s.y),i=new fl(e.i,e.x,e.y),n=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=n,n.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function xh(s,e,t,i){let n=new fl(s,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function tr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function fl(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var rn=class s{static area(e){let t=e.length,i=0;for(let n=t-1,r=0;r<t;n=r++)i+=e[n].x*e[r].y-e[r].x*e[n].y;return .5*i}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let i=[],n=[],r=[];Eh(e),Mh(i,e);let a=e.length;t.forEach(Eh);for(let c=0;c<t.length;c++)n.push(a),a+=t[c].length,Mh(i,t[c]);let o=_p(i,n);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Eh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Mh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var cn=class s extends st{constructor(e=new $i([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],r=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Cp,v,x,M,E,b,T=!1;_&&(v=_.getSpacedPoints(h),T=!0,u=!1,x=_.computeFrenetFrames(h,!1),M=new P,E=new P,b=new P),u||(f=0,p=0,m=0,y=0);let I=o.extractPoints(l),D=I.shape,V=I.holes;if(!rn.isClockWise(D)){D=D.reverse();for(let z=0,W=V.length;z<W;z++){let J=V[z];rn.isClockWise(J)&&(V[z]=J.reverse())}}let L=rn.triangulateShape(D,V),U=D;for(let z=0,W=V.length;z<W;z++){let J=V[z];D=D.concat(J)}function H(z,W,J){return W||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(W,J)}let X=D.length,oe=L.length;function $(z,W,J){let ce,ee,S,ae=z.x-W.x,Y=z.y-W.y,te=J.x-z.x,ye=J.y-z.y,we=ae*ae+Y*Y,be=ae*ye-Y*te;if(Math.abs(be)>Number.EPSILON){let Ie=Math.sqrt(we),Be=Math.sqrt(te*te+ye*ye),Pe=W.x-Y/Ie,q=W.y+ae/Ie,ve=((J.x-ye/Be-Pe)*ye-(J.y+te/Be-q)*te)/(ae*ye-Y*te);ce=Pe+ae*ve-z.x,ee=q+Y*ve-z.y;let Re=ce*ce+ee*ee;if(Re<=2)return new ge(ce,ee);S=Math.sqrt(Re/2)}else{let Ie=!1;ae>Number.EPSILON?te>Number.EPSILON&&(Ie=!0):ae<-Number.EPSILON?te<-Number.EPSILON&&(Ie=!0):Math.sign(Y)===Math.sign(ye)&&(Ie=!0),Ie?(ce=-Y,ee=ae,S=Math.sqrt(we)):(ce=ae,ee=Y,S=Math.sqrt(we/2))}return new ge(ce/S,ee/S)}let O=[];for(let z=0,W=U.length,J=W-1,ce=z+1;z<W;z++,J++,ce++)J===W&&(J=0),ce===W&&(ce=0),O[z]=$(U[z],U[J],U[ce]);let k=[],G,Z=O.concat();for(let z=0,W=V.length;z<W;z++){let J=V[z];G=[];for(let ce=0,ee=J.length,S=ee-1,ae=ce+1;ce<ee;ce++,S++,ae++)S===ee&&(S=0),ae===ee&&(ae=0),G[ce]=$(J[ce],J[S],J[ae]);k.push(G),Z=Z.concat(G)}for(let z=0;z<f;z++){let W=z/f,J=p*Math.cos(W*Math.PI/2),ce=m*Math.sin(W*Math.PI/2)+y;for(let ee=0,S=U.length;ee<S;ee++){let ae=H(U[ee],O[ee],ce);A(ae.x,ae.y,-J)}for(let ee=0,S=V.length;ee<S;ee++){let ae=V[ee];G=k[ee];for(let Y=0,te=ae.length;Y<te;Y++){let ye=H(ae[Y],G[Y],ce);A(ye.x,ye.y,-J)}}}let _e=m+y;for(let z=0;z<X;z++){let W=u?H(D[z],Z[z],_e):D[z];T?(E.copy(x.normals[0]).multiplyScalar(W.x),M.copy(x.binormals[0]).multiplyScalar(W.y),b.copy(v[0]).add(E).add(M),A(b.x,b.y,b.z)):A(W.x,W.y,0)}for(let z=1;z<=h;z++)for(let W=0;W<X;W++){let J=u?H(D[W],Z[W],_e):D[W];T?(E.copy(x.normals[z]).multiplyScalar(J.x),M.copy(x.binormals[z]).multiplyScalar(J.y),b.copy(v[z]).add(E).add(M),A(b.x,b.y,b.z)):A(J.x,J.y,d/h*z)}for(let z=f-1;z>=0;z--){let W=z/f,J=p*Math.cos(W*Math.PI/2),ce=m*Math.sin(W*Math.PI/2)+y;for(let ee=0,S=U.length;ee<S;ee++){let ae=H(U[ee],O[ee],ce);A(ae.x,ae.y,d+J)}for(let ee=0,S=V.length;ee<S;ee++){let ae=V[ee];G=k[ee];for(let Y=0,te=ae.length;Y<te;Y++){let ye=H(ae[Y],G[Y],ce);T?A(ye.x,ye.y+v[h-1].y,v[h-1].x+J):A(ye.x,ye.y,d+J)}}}function w(z,W){let J=z.length;for(;--J>=0;){let ce=J,ee=J-1;ee<0&&(ee=z.length-1);for(let S=0,ae=h+2*f;S<ae;S++){let Y=X*S,te=X*(S+1);ne(W+ce+Y,W+ee+Y,W+ee+te,W+ce+te)}}}function A(z,W,J){c.push(z),c.push(W),c.push(J)}function F(z,W,J){N(z),N(W),N(J);let ce=n.length/3,ee=g.generateTopUV(i,n,ce-3,ce-2,ce-1);ie(ee[0]),ie(ee[1]),ie(ee[2])}function ne(z,W,J,ce){N(z),N(W),N(ce),N(W),N(J),N(ce);let ee=n.length/3,S=g.generateSideWallUV(i,n,ee-6,ee-3,ee-2,ee-1);ie(S[0]),ie(S[1]),ie(S[3]),ie(S[1]),ie(S[2]),ie(S[3])}function N(z){n.push(c[3*z+0]),n.push(c[3*z+1]),n.push(c[3*z+2])}function ie(z){r.push(z.x),r.push(z.y)}(function(){let z=n.length/3;if(u){let W=0,J=X*W;for(let ce=0;ce<oe;ce++){let ee=L[ce];F(ee[2]+J,ee[1]+J,ee[0]+J)}W=h+2*f,J=X*W;for(let ce=0;ce<oe;ce++){let ee=L[ce];F(ee[0]+J,ee[1]+J,ee[2]+J)}}else{for(let W=0;W<oe;W++){let J=L[W];F(J[2],J[1],J[0])}for(let W=0;W<oe;W++){let J=L[W];F(J[0]+X*h,J[1]+X*h,J[2]+X*h)}}i.addGroup(z,n.length/3-z,0)})(),(function(){let z=n.length/3,W=0;w(U,W),W+=U.length;for(let J=0,ce=V.length;J<ce;J++){let ee=V[J];w(ee,W),W+=ee.length}i.addGroup(z,n.length/3-z,1)})()}this.setAttribute("position",new Ne(n,3)),this.setAttribute("uv",new Ne(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let o=t[r];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new wa[n.type]().fromJSON(n)),new s(i,e.options)}},Cp={generateTopUV:function(s,e,t,i,n){let r=e[3*t],a=e[3*t+1],o=e[3*i],c=e[3*i+1],l=e[3*n],h=e[3*n+1];return[new ge(r,a),new ge(o,c),new ge(l,h)]},generateSideWallUV:function(s,e,t,i,n,r){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*i],h=e[3*i+1],d=e[3*i+2],u=e[3*n],p=e[3*n+1],m=e[3*n+2],y=e[3*r],f=e[3*r+1],_=e[3*r+2];return Math.abs(o-h)<Math.abs(a-l)?[new ge(a,1-c),new ge(l,1-d),new ge(u,1-m),new ge(y,1-_)]:[new ge(o,1-c),new ge(h,1-d),new ge(p,1-m),new ge(f,1-_)]}},gs=class s extends Ln{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Pt=class s extends Ln{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ir=class s extends st{constructor(e=.5,t=1,i=32,n=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i);let o=[],c=[],l=[],h=[],d=e,u=(t-e)/(n=Math.max(1,n)),p=new P,m=new ge;for(let y=0;y<=n;y++){for(let f=0;f<=i;f++){let _=r+f/i*a;p.x=d*Math.cos(_),p.y=d*Math.sin(_),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let y=0;y<n;y++){let f=y*(i+1);for(let _=0;_<i;_++){let g=_+f,v=g,x=g+i+1,M=g+i+2,E=g+1;o.push(v,x,E),o.push(x,M,E)}}this.setIndex(o),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ml=class s extends st{constructor(e=new $i([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let d=n.length/3,u=h.extractPoints(t),p=u.shape,m=u.holes;rn.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,_=m.length;f<_;f++){let g=m[f];rn.isClockWise(g)===!0&&(m[f]=g.reverse())}let y=rn.triangulateShape(p,m);for(let f=0,_=m.length;f<_;f++){let g=m[f];p=p.concat(g)}for(let f=0,_=p.length;f<_;f++){let g=p[f];n.push(g.x,g.y,0),r.push(0,0,1),a.push(g.x,g.y)}for(let f=0,_=y.length;f<_;f++){let g=y[f],v=g[0]+d,x=g[1]+d,M=g[2]+d;i.push(v,x,M),c+=3}}this.setIndex(i),this.setAttribute("position",new Ne(n,3)),this.setAttribute("normal",new Ne(r,3)),this.setAttribute("uv",new Ne(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,r=t.length;n<r;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,r=e.shapes.length;n<r;n++){let a=t[e.shapes[n]];i.push(a)}return new s(i,e.curveSegments)}},yt=class s extends st{constructor(e=1,t=32,i=16,n=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new P,u=new P,p=[],m=[],y=[],f=[];for(let _=0;_<=i;_++){let g=[],v=_/i,x=0;_===0&&a===0?x=.5/t:_===i&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let E=M/t;d.x=-e*Math.cos(n+E*r)*Math.sin(a+v*o),d.y=e*Math.cos(a+v*o),d.z=e*Math.sin(n+E*r)*Math.sin(a+v*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),f.push(E+x,1-v),g.push(l++)}h.push(g)}for(let _=0;_<i;_++)for(let g=0;g<t;g++){let v=h[_][g+1],x=h[_][g],M=h[_+1][g],E=h[_+1][g+1];(_!==0||a>0)&&p.push(v,x,E),(_!==i-1||c<Math.PI)&&p.push(x,M,E)}this.setIndex(p),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},gl=class s extends Ln{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ei=class s extends st{constructor(e=1,t=.4,i=12,n=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],c=[],l=[],h=new P,d=new P,u=new P;for(let p=0;p<=i;p++)for(let m=0;m<=n;m++){let y=m/n*r,f=p/i*Math.PI*2;d.x=(e+t*Math.cos(f))*Math.cos(y),d.y=(e+t*Math.cos(f))*Math.sin(y),d.z=t*Math.sin(f),o.push(d.x,d.y,d.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/n),l.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=n;m++){let y=(n+1)*p+m-1,f=(n+1)*(p-1)+m-1,_=(n+1)*(p-1)+m,g=(n+1)*p+m;a.push(y,f,g),a.push(f,_,g)}this.setIndex(a),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},yl=class s extends st{constructor(e=1,t=.4,i=64,n=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:r,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],c=[],l=[],h=[],d=new P,u=new P,p=new P,m=new P,y=new P,f=new P,_=new P;for(let v=0;v<=i;++v){let x=v/i*r*Math.PI*2;g(x,r,a,e,p),g(x+.01,r,a,e,m),f.subVectors(m,p),_.addVectors(m,p),y.crossVectors(f,_),_.crossVectors(y,f),y.normalize(),_.normalize();for(let M=0;M<=n;++M){let E=M/n*Math.PI*2,b=-t*Math.cos(E),T=t*Math.sin(E);d.x=p.x+(b*_.x+T*y.x),d.y=p.y+(b*_.y+T*y.y),d.z=p.z+(b*_.z+T*y.z),c.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),l.push(u.x,u.y,u.z),h.push(v/i),h.push(M/n)}}for(let v=1;v<=i;v++)for(let x=1;x<=n;x++){let M=(n+1)*(v-1)+(x-1),E=(n+1)*v+(x-1),b=(n+1)*v+x,T=(n+1)*(v-1)+x;o.push(M,E,T),o.push(E,b,T)}function g(v,x,M,E,b){let T=Math.cos(v),I=Math.sin(v),D=M/x*v,V=Math.cos(D);b.x=E*(2+V)*.5*T,b.y=E*(2+V)*I*.5,b.z=E*Math.sin(D)*.5}this.setIndex(o),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},vl=class s extends st{constructor(e=new Ma(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,c=new P,l=new ge,h=new P,d=[],u=[],p=[],m=[];function y(f){h=e.getPointAt(f/t,h);let _=a.normals[f],g=a.binormals[f];for(let v=0;v<=n;v++){let x=v/n*Math.PI*2,M=Math.sin(x),E=-Math.cos(x);c.x=E*_.x+M*g.x,c.y=E*_.y+M*g.y,c.z=E*_.z+M*g.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,d.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)y(f);y(r===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let _=0;_<=n;_++)l.x=f/t,l.y=_/n,p.push(l.x,l.y)})(),(function(){for(let f=1;f<=t;f++)for(let _=1;_<=n;_++){let g=(n+1)*(f-1)+(_-1),v=(n+1)*f+(_-1),x=(n+1)*f+_,M=(n+1)*(f-1)+_;m.push(g,v,M),m.push(v,x,M)}})()})(),this.setIndex(m),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new wa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},_l=class extends st{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new P,r=new P;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let d=c[l],u=d.start;for(let p=u,m=u+d.count;p<m;p+=3)for(let y=0;y<3;y++){let f=o.getX(p+y),_=o.getX(p+(y+1)%3);n.fromBufferAttribute(a,f),r.fromBufferAttribute(a,_),bh(n,r,i)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,d=3*o+(l+1)%3;n.fromBufferAttribute(a,h),r.fromBufferAttribute(a,d),bh(n,r,i)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ne(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function bh(s,e,t){let i=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var Uf=Object.freeze({__proto__:null,BoxGeometry:re,CapsuleGeometry:Ks,CircleGeometry:dl,ConeGeometry:gt,CylinderGeometry:Ce,DodecahedronGeometry:Ut,EdgesGeometry:ul,ExtrudeGeometry:cn,IcosahedronGeometry:gs,LatheGeometry:Sa,OctahedronGeometry:Pt,PlaneGeometry:Kt,PolyhedronGeometry:Ln,RingGeometry:ir,ShapeGeometry:ml,SphereGeometry:yt,TetrahedronGeometry:gl,TorusGeometry:Ei,TorusKnotGeometry:yl,TubeGeometry:vl,WireframeGeometry:_l});var zt=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ta=class extends zt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ra=class extends xi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Le(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function $r(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Pp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var ys=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];t:{e:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break i}if(e>=r)break t;{let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xl=class extends ys{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ec,endingEnd:Ec}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mc:r=e,o=2*t-i;break;case bc:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Mc:a=e,c=2*i-t;break;case bc:a=1,c=i+n[1]-n[0];break;default:a=e-1,c=t}let l=.5*(i-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(i-t)/(n-t),y=m*m,f=y*m,_=-u*f+2*u*y-u*m,g=(1+u)*f+(-1.5-2*u)*y+(-.5+u)*m+1,v=(-1-p)*f+(1.5+p)*y+.5*m,x=p*f-p*y;for(let M=0;M!==o;++M)r[M]=_*a[h+M]+g*a[l+M]+v*a[c+M]+x*a[d+M];return r}},El=class extends ys{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(n-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Ml=class extends ys{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},_i=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$r(t,this.TimeBufferType),this.values=$r(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:$r(e.times,Array),values:$r(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Yr:t=this.InterpolantFactoryMethodDiscrete;break;case Zr:t=this.InterpolantFactoryMethodLinear;break;case Ka:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return Zr;case this.InterpolantFactoryMethodSmooth:return Ka}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(n!==void 0&&Pp(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ka,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(n)c=!0;else{let h=o*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[d+p]||m!==t[u+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let u=0;u!==i;++u)t[d+u]=t[h+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};_i.prototype.TimeBufferType=Float32Array,_i.prototype.ValueBufferType=Float32Array,_i.prototype.DefaultInterpolation=Zr;var bn=class extends _i{};bn.prototype.ValueTypeName="bool",bn.prototype.ValueBufferType=Array,bn.prototype.DefaultInterpolation=Yr,bn.prototype.InterpolantFactoryMethodLinear=void 0,bn.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends _i{};bl.prototype.ValueTypeName="color";var wl=class extends _i{};wl.prototype.ValueTypeName="number";var Sl=class extends ys{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(n-t),l=e*o;for(let h=l+o;l!==h;l+=4)ni.slerpFlat(r,0,a,l-o,a,l,c);return r}},Vs=class extends _i{InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}};Vs.prototype.ValueTypeName="quaternion",Vs.prototype.DefaultInterpolation=Zr,Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var wn=class extends _i{};wn.prototype.ValueTypeName="string",wn.prototype.ValueBufferType=Array,wn.prototype.DefaultInterpolation=Yr,wn.prototype.InterpolantFactoryMethodLinear=void 0,wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends _i{};Tl.prototype.ValueTypeName="vector";var Rl=class{constructor(e,t,i){let n=this,r,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){c++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,c),o===c&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],m=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},Lp=new Rl,Al=class{constructor(e){this.manager=e!==void 0?e:Lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(n,r){i.load(e,n,t,r)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Al.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=class extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Aa=class extends nr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ao=new $e,wh=new P,Sh=new P,Ca=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;wh.setFromMatrixPosition(e.matrixWorld),t.position.copy(wh),Sh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sh),t.updateMatrixWorld(),Ao.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ao),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ao)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Th=new $e,Bs=new P,Co=new P,Cl=class extends Ca{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Bs.setFromMatrixPosition(e.matrixWorld),i.position.copy(Bs),Co.copy(i.position),Co.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Co),i.updateMatrixWorld(),n.makeTranslation(-Bs.x,-Bs.y,-Bs.z),Th.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Th)}},Pa=class extends nr{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Cl}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Pl=class extends Ca{constructor(){super(new ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},La=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new Pl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Hf=new $e,Nf=new $e,Bf=new $e;var Ia=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Rh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Rh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Rh(){return(typeof performance>"u"?Date:performance).now()}var Of=new P,kf=new ni,Gf=new P,Ff=new P;var zf=new P,Vf=new ni,Wf=new P,Xf=new P;var kl="\\[\\]\\.:\\/",Ip=new RegExp("["+kl+"]","g"),Po="[^"+kl+"]",Dp="[^"+kl.replace("\\.","")+"]",Up=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Po)+/(WCOD+)?/.source.replace("WCOD",Dp)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Po)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Po)+"$"),Hp=["material","materials","bones","map"],dt=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ip,"")}static parseTrackName(e){let t=Up.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Hp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[n];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=class{constructor(s,e,t){let i=t||dt.parseTrackName(e);this._targetGroup=s,this._bindings=s.subscribe_(e,i)}getValue(s,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(s,e)}setValue(s,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(s,e)}bind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].bind()}unbind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].unbind()}},dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray],dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jf=new Float32Array(1);var vs=class{constructor(e,t,i=0,n=1/0){this.ray=new Xi(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return Ll(e,this,i,t),i.sort(Ah),i}intersectObjects(e,t=!0,i=[]){for(let n=0,r=e.length;n<r;n++)Ll(e[n],this,i,t);return i.sort(Ah),i}};function Ah(s,e){return s.distance-e.distance}function Ll(s,e,t,i){if(s.layers.test(e.layers)&&s.raycast(e,t),i===!0){let n=s.children;for(let r=0,a=n.length;r<a;r++)Ll(n[r],e,t,!0)}}var sr=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(bt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var $f=new ge;var qf=new P,Yf=new P;var Zf=new P;var Jf=new P,Kf=new $e,Qf=new $e;var em=new P,tm=new Le,im=new Le;var rr=class extends sl{constructor(e=10,t=10,i=4473924,n=8947848){i=new Le(i),n=new Le(n);let r=t/2,a=e/t,o=e/2,c=[],l=[];for(let d=0,u=0,p=-o;d<=t;d++,p+=a){c.push(-o,0,p,o,0,p),c.push(p,0,-o,p,0,o);let m=d===r?i:n;m.toArray(l,u),u+=3,m.toArray(l,u),u+=3,m.toArray(l,u),u+=3,m.toArray(l,u),u+=3}let h=new st;h.setAttribute("position",new Ne(c,3)),h.setAttribute("color",new Ne(l,3)),super(h,new va({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var nm=new P,sm=new P,rm=new P;var am=new P,om=new $s;var lm=new Li;var cm=new P;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var ed={type:"change"},Gl={type:"start"},td={type:"end"},Ba=new Xi,id=new $t,Np=Math.cos(70*xt.DEG2RAD),Oa=class extends Pi{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vt.ROTATE,MIDDLE:Vt.DOLLY,RIGHT:Vt.PAN},this.touches={ONE:Qt.ROTATE,TWO:Qt.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(B){B.addEventListener("keydown",q),this._domElementKeyEvents=B},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",q),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(ed),i.update(),r=n.NONE},this.update=(function(){let B=new P,Ee=new ni().setFromUnitVectors(e.up,new P(0,1,0)),He=Ee.clone().invert(),ze=new P,K=new ni,nt=new P,et=2*Math.PI;return function(ri=null){let qt=i.object.position;B.copy(qt).sub(i.target),B.applyQuaternion(Ee),o.setFromVector3(B),i.autoRotate&&r===n.NONE&&V(I(ri)),i.enableDamping?(o.theta+=c.theta*i.dampingFactor,o.phi+=c.phi*i.dampingFactor):(o.theta+=c.theta,o.phi+=c.phi);let St=i.minAzimuthAngle,Tt=i.maxAzimuthAngle;isFinite(St)&&isFinite(Tt)&&(St<-Math.PI?St+=et:St>Math.PI&&(St-=et),Tt<-Math.PI?Tt+=et:Tt>Math.PI&&(Tt-=et),St<=Tt?o.theta=Math.max(St,Math.min(Tt,o.theta)):o.theta=o.theta>(St+Tt)/2?Math.max(St,o.theta):Math.min(Tt,o.theta)),o.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,o.phi)),o.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(h,i.dampingFactor):i.target.add(h),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor),i.zoomToCursor&&E||i.object.isOrthographicCamera?o.radius=k(o.radius):o.radius=k(o.radius*l),B.setFromSpherical(o),B.applyQuaternion(He),qt.copy(i.target).add(B),i.object.lookAt(i.target),i.enableDamping===!0?(c.theta*=1-i.dampingFactor,c.phi*=1-i.dampingFactor,h.multiplyScalar(1-i.dampingFactor)):(c.set(0,0,0),h.set(0,0,0));let Ui=!1;if(i.zoomToCursor&&E){let ai=null;if(i.object.isPerspectiveCamera){let di=B.length();ai=k(di*l);let ui=di-ai;i.object.position.addScaledVector(x,ui),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){let di=new P(M.x,M.y,0);di.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),Ui=!0;let ui=new P(M.x,M.y,0);ui.unproject(i.object),i.object.position.sub(ui).add(di),i.object.updateMatrixWorld(),ai=B.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;ai!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(ai).add(i.object.position):(Ba.origin.copy(i.object.position),Ba.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(Ba.direction))<Np?e.lookAt(i.target):(id.setFromNormalAndCoplanarPoint(i.object.up,i.target),Ba.intersectPlane(id,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),Ui=!0);return l=1,E=!1,Ui||ze.distanceToSquared(i.object.position)>a||8*(1-K.dot(i.object.quaternion))>a||nt.distanceToSquared(i.target)>0?(i.dispatchEvent(ed),ze.copy(i.object.position),K.copy(i.object.quaternion),nt.copy(i.target),!0):!1}})(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",ue),i.domElement.removeEventListener("pointerdown",ye),i.domElement.removeEventListener("pointercancel",be),i.domElement.removeEventListener("wheel",Pe),i.domElement.removeEventListener("pointermove",we),i.domElement.removeEventListener("pointerup",be),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",q),i._domElementKeyEvents=null)};let i=this,n={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=n.NONE,a=1e-6,o=new sr,c=new sr,l=1,h=new P,d=new ge,u=new ge,p=new ge,m=new ge,y=new ge,f=new ge,_=new ge,g=new ge,v=new ge,x=new P,M=new ge,E=!1,b=[],T={};function I(B){return B!==null?2*Math.PI/60*i.autoRotateSpeed*B:2*Math.PI/60/60*i.autoRotateSpeed}function D(B){let Ee=Math.abs(B)/(100*(window.devicePixelRatio|0));return Math.pow(.95,i.zoomSpeed*Ee)}function V(B){c.theta-=B}function L(B){c.phi-=B}let U=(function(){let B=new P;return function(He,ze){B.setFromMatrixColumn(ze,0),B.multiplyScalar(-He),h.add(B)}})(),H=(function(){let B=new P;return function(He,ze){i.screenSpacePanning===!0?B.setFromMatrixColumn(ze,1):(B.setFromMatrixColumn(ze,0),B.crossVectors(i.object.up,B)),B.multiplyScalar(He),h.add(B)}})(),X=(function(){let B=new P;return function(He,ze){let K=i.domElement;if(i.object.isPerspectiveCamera){let nt=i.object.position;B.copy(nt).sub(i.target);let et=B.length();et*=Math.tan(i.object.fov/2*Math.PI/180),U(2*He*et/K.clientHeight,i.object.matrix),H(2*ze*et/K.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(U(He*(i.object.right-i.object.left)/i.object.zoom/K.clientWidth,i.object.matrix),H(ze*(i.object.top-i.object.bottom)/i.object.zoom/K.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}})();function oe(B){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l/=B:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function $(B){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l*=B:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function O(B,Ee){if(!i.zoomToCursor)return;E=!0;let He=i.domElement.getBoundingClientRect(),ze=B-He.left,K=Ee-He.top,nt=He.width,et=He.height;M.x=ze/nt*2-1,M.y=-(K/et)*2+1,x.set(M.x,M.y,1).unproject(i.object).sub(i.object.position).normalize()}function k(B){return Math.max(i.minDistance,Math.min(i.maxDistance,B))}function G(B){d.set(B.clientX,B.clientY)}function Z(B){O(B.clientX,B.clientX),_.set(B.clientX,B.clientY)}function _e(B){m.set(B.clientX,B.clientY)}function w(B){u.set(B.clientX,B.clientY),p.subVectors(u,d).multiplyScalar(i.rotateSpeed);let Ee=i.domElement;V(2*Math.PI*p.x/Ee.clientHeight),L(2*Math.PI*p.y/Ee.clientHeight),d.copy(u),i.update()}function A(B){g.set(B.clientX,B.clientY),v.subVectors(g,_),v.y>0?oe(D(v.y)):v.y<0&&$(D(v.y)),_.copy(g),i.update()}function F(B){y.set(B.clientX,B.clientY),f.subVectors(y,m).multiplyScalar(i.panSpeed),X(f.x,f.y),m.copy(y),i.update()}function ne(B){O(B.clientX,B.clientY),B.deltaY<0?$(D(B.deltaY)):B.deltaY>0&&oe(D(B.deltaY)),i.update()}function N(B){let Ee=!1;switch(B.code){case i.keys.UP:B.ctrlKey||B.metaKey||B.shiftKey?L(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):X(0,i.keyPanSpeed),Ee=!0;break;case i.keys.BOTTOM:B.ctrlKey||B.metaKey||B.shiftKey?L(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):X(0,-i.keyPanSpeed),Ee=!0;break;case i.keys.LEFT:B.ctrlKey||B.metaKey||B.shiftKey?V(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):X(i.keyPanSpeed,0),Ee=!0;break;case i.keys.RIGHT:B.ctrlKey||B.metaKey||B.shiftKey?V(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):X(-i.keyPanSpeed,0),Ee=!0;break}Ee&&(B.preventDefault(),i.update())}function ie(B){if(b.length===1)d.set(B.pageX,B.pageY);else{let Ee=it(B),He=.5*(B.pageX+Ee.x),ze=.5*(B.pageY+Ee.y);d.set(He,ze)}}function z(B){if(b.length===1)m.set(B.pageX,B.pageY);else{let Ee=it(B),He=.5*(B.pageX+Ee.x),ze=.5*(B.pageY+Ee.y);m.set(He,ze)}}function W(B){let Ee=it(B),He=B.pageX-Ee.x,ze=B.pageY-Ee.y,K=Math.sqrt(He*He+ze*ze);_.set(0,K)}function J(B){i.enableZoom&&W(B),i.enablePan&&z(B)}function ce(B){i.enableZoom&&W(B),i.enableRotate&&ie(B)}function ee(B){if(b.length==1)u.set(B.pageX,B.pageY);else{let He=it(B),ze=.5*(B.pageX+He.x),K=.5*(B.pageY+He.y);u.set(ze,K)}p.subVectors(u,d).multiplyScalar(i.rotateSpeed);let Ee=i.domElement;V(2*Math.PI*p.x/Ee.clientHeight),L(2*Math.PI*p.y/Ee.clientHeight),d.copy(u)}function S(B){if(b.length===1)y.set(B.pageX,B.pageY);else{let Ee=it(B),He=.5*(B.pageX+Ee.x),ze=.5*(B.pageY+Ee.y);y.set(He,ze)}f.subVectors(y,m).multiplyScalar(i.panSpeed),X(f.x,f.y),m.copy(y)}function ae(B){let Ee=it(B),He=B.pageX-Ee.x,ze=B.pageY-Ee.y,K=Math.sqrt(He*He+ze*ze);g.set(0,K),v.set(0,Math.pow(g.y/_.y,i.zoomSpeed)),oe(v.y),_.copy(g);let nt=(B.pageX+Ee.x)*.5,et=(B.pageY+Ee.y)*.5;O(nt,et)}function Y(B){i.enableZoom&&ae(B),i.enablePan&&S(B)}function te(B){i.enableZoom&&ae(B),i.enableRotate&&ee(B)}function ye(B){i.enabled!==!1&&(b.length===0&&(i.domElement.setPointerCapture(B.pointerId),i.domElement.addEventListener("pointermove",we),i.domElement.addEventListener("pointerup",be)),xe(B),B.pointerType==="touch"?ve(B):Ie(B))}function we(B){i.enabled!==!1&&(B.pointerType==="touch"?Re(B):Be(B))}function be(B){Me(B),b.length===0&&(i.domElement.releasePointerCapture(B.pointerId),i.domElement.removeEventListener("pointermove",we),i.domElement.removeEventListener("pointerup",be)),i.dispatchEvent(td),r=n.NONE}function Ie(B){let Ee;switch(B.button){case 0:Ee=i.mouseButtons.LEFT;break;case 1:Ee=i.mouseButtons.MIDDLE;break;case 2:Ee=i.mouseButtons.RIGHT;break;default:Ee=-1}switch(Ee){case Vt.DOLLY:if(i.enableZoom===!1)return;Z(B),r=n.DOLLY;break;case Vt.ROTATE:if(B.ctrlKey||B.metaKey||B.shiftKey){if(i.enablePan===!1)return;_e(B),r=n.PAN}else{if(i.enableRotate===!1)return;G(B),r=n.ROTATE}break;case Vt.PAN:if(B.ctrlKey||B.metaKey||B.shiftKey){if(i.enableRotate===!1)return;G(B),r=n.ROTATE}else{if(i.enablePan===!1)return;_e(B),r=n.PAN}break;default:r=n.NONE}r!==n.NONE&&i.dispatchEvent(Gl)}function Be(B){switch(r){case n.ROTATE:if(i.enableRotate===!1)return;w(B);break;case n.DOLLY:if(i.enableZoom===!1)return;A(B);break;case n.PAN:if(i.enablePan===!1)return;F(B);break}}function Pe(B){i.enabled===!1||i.enableZoom===!1||r!==n.NONE||(B.preventDefault(),i.dispatchEvent(Gl),ne(B),i.dispatchEvent(td))}function q(B){i.enabled===!1||i.enablePan===!1||N(B)}function ve(B){switch(ot(B),b.length){case 1:switch(i.touches.ONE){case Qt.ROTATE:if(i.enableRotate===!1)return;ie(B),r=n.TOUCH_ROTATE;break;case Qt.PAN:if(i.enablePan===!1)return;z(B),r=n.TOUCH_PAN;break;default:r=n.NONE}break;case 2:switch(i.touches.TWO){case Qt.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;J(B),r=n.TOUCH_DOLLY_PAN;break;case Qt.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;ce(B),r=n.TOUCH_DOLLY_ROTATE;break;default:r=n.NONE}break;default:r=n.NONE}r!==n.NONE&&i.dispatchEvent(Gl)}function Re(B){switch(ot(B),r){case n.TOUCH_ROTATE:if(i.enableRotate===!1)return;ee(B),i.update();break;case n.TOUCH_PAN:if(i.enablePan===!1)return;S(B),i.update();break;case n.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;Y(B),i.update();break;case n.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;te(B),i.update();break;default:r=n.NONE}}function ue(B){i.enabled!==!1&&B.preventDefault()}function xe(B){b.push(B.pointerId)}function Me(B){delete T[B.pointerId];for(let Ee=0;Ee<b.length;Ee++)if(b[Ee]==B.pointerId){b.splice(Ee,1);return}}function ot(B){let Ee=T[B.pointerId];Ee===void 0&&(Ee=new ge,T[B.pointerId]=Ee),Ee.set(B.pageX,B.pageY)}function it(B){let Ee=B.pointerId===b[0]?b[1]:b[0];return T[Ee]}i.domElement.addEventListener("contextmenu",ue),i.domElement.addEventListener("pointerdown",ye),i.domElement.addEventListener("pointercancel",be),i.domElement.addEventListener("wheel",Pe,{passive:!1}),this.update()}};var Bp={2025:[1,29],2026:[2,17],2027:[2,6],2028:[1,26],2029:[2,13],2030:[2,3],2031:[1,23],2032:[2,11],2033:[1,31],2034:[2,19],2035:[2,8]},Op={2025:[10,6],2026:[9,25],2027:[9,15],2028:[10,3],2029:[9,22],2030:[9,12],2031:[10,1],2032:[9,19],2033:[9,8],2034:[9,27],2035:[9,16]},xs={christmas:{id:"christmas",label:"\u{1F384} \u8056\u8A95\u51AC\u96EA\u5B63"},lunar_new_year:{id:"lunar_new_year",label:"\u{1F3EE} \u8FB2\u66C6\u6625\u7BC0"},halloween:{id:"halloween",label:"\u{1F383} \u842C\u8056\u591C"},mid_autumn:{id:"mid_autumn",label:"\u{1F315} \u4E2D\u79CB\u4F73\u7BC0"}};function Es(s,e,t,i,n=10){let r=Date.UTC(s.getFullYear(),s.getMonth(),s.getDate()),a=Date.UTC(e,t-1,i);return Math.abs(r-a)/864e5<=n}function nd(s=new Date){try{if(typeof window<"u"){let i=[];try{window.location&&window.location.search&&i.push(window.location.search)}catch{}try{window.parent&&window.parent!==window&&window.parent.location&&window.parent.location.search&&i.push(window.parent.location.search)}catch{}try{window.top&&window.top!==window&&window.top.location&&window.top.location.search&&i.push(window.top.location.search)}catch{}for(let n of i){let r=new URLSearchParams(n).get("festival");if(r==="none")return null;if(r&&xs[r])return xs[r]}}}catch{}let e=s.getFullYear();if(Es(s,e,12,25,10)||Es(s,e-1,12,25,10)||Es(s,e+1,12,25,10))return xs.christmas;for(let i of[e-1,e,e+1]){let n=Bp[i];if(n&&Es(s,i,n[0],n[1],10))return xs.lunar_new_year}let t=Op[e];return t&&Es(s,e,t[0],t[1],10)?xs.mid_autumn:Es(s,e,10,31,10)?xs.halloween:null}function Hn(s,e=1,t=1){let i=document.createElement("canvas");i.width=256,i.height=256,s(i.getContext("2d"),256);let n=new Pn(i);return n.wrapS=n.wrapT=on,n.repeat.set(e,t),n.colorSpace=_t,n}var ke=(s,e={})=>new zt({color:s,roughness:e.roughness??.84,metalness:e.metalness??.05,...e});function sd(s){let e=new De;e.position.set(1.2,0,-11);let t=(l=.72,h=.68,d=5387035)=>{let u=new De,p=ke(d,{roughness:.85}),m=new R(new re(l,h,.1),p),y=new R(new re(l-.14,h-.14,.12),ke(1981023,{emissive:16498468,emissiveIntensity:.85,roughness:.25})),f=new R(new re(l-.1,.05,.13),p),_=new R(new re(.05,h-.1,.13),p);return u.add(m,y,f,_),u},i=(l=16498468,h=16096779)=>{let d=new De,u=new R(new Ce(.06,.11,.06,6),ke(3359061,{metalness:.6}));u.position.y=.11;let p=new R(new Ce(.08,.07,.16,6),ke(l,{emissive:h,emissiveIntensity:1.5,roughness:.2}));return d.add(u,p),d},n=new De;{let l=ke(15786436,{roughness:.9,side:hn}),h=ke(14205851,{roughness:.9}),d=ke(8146219,{roughness:.85}),u=new R(new re(3.2,.14,3.2),ke(9263922,{roughness:.88}));u.position.y=.07,u.receiveShadow=!0;let p=new $i;p.moveTo(-1.25,0),p.lineTo(1.25,0),p.lineTo(0,1.85),p.closePath();let m=new cn(p,{depth:2.5,bevelEnabled:!1});m.translate(0,.12,-1.25);let y=new R(m,l);y.castShadow=!0,y.receiveShadow=!0;let f=new R(new Ce(.045,.045,2.85,8),d);f.rotation.x=Math.PI/2,f.position.set(0,1.98,0);let _=new R(new Ce(.04,.05,1.95,8),d);_.position.set(0,1.04,1.32);let g=new R(new gt(.55,1.28,3),ke(1976635,{roughness:.95}));g.scale.set(.95,1,.15),g.position.set(0,.76,1.24);let v=new R(new Ce(.11,.13,1.15,8),h);v.position.set(-.46,.7,1.28),v.rotation.z=-.35;let x=v.clone();x.position.x=.46,x.rotation.z=.35;let M=i(6220500,1357990);M.position.set(0,1.7,1.38);let E=new R(new re(.46,.38,.46),d);E.position.set(1.38,.31,.55),E.castShadow=!0,n.add(u,y,f,_,g,v,x,M,E)}let r=new De;{let l=ke(15918799,{roughness:.9}),h=ke(5401919,{roughness:.85,side:hn}),d=ke(14337699,{roughness:.9}),u=ke(7029286,{roughness:.85}),p=new R(new re(3.2,.14,3.4),ke(9263922,{roughness:.85}));p.position.set(0,.07,.16),p.receiveShadow=!0,p.castShadow=!0;let m=new $i;m.moveTo(-1.38,0),m.lineTo(1.38,0),m.lineTo(1.18,.82),m.lineTo(0,2.02),m.lineTo(-1.18,.82),m.closePath();let y=new cn(m,{depth:2.35,bevelEnabled:!1});y.translate(0,.14,-1.35);let f=new R(y,l);f.castShadow=!0,f.receiveShadow=!0;let _=new R(new re(1.75,.06,3.25),h);_.position.set(-.72,1.6,.12),_.rotation.z=.78,_.castShadow=!0;let g=new R(new re(1.75,.06,3.25),h);g.position.set(.72,1.6,.12),g.rotation.z=-.78,g.castShadow=!0;let v=new R(new Ce(.045,.045,3.35,8),u);v.rotation.x=Math.PI/2,v.position.set(0,2.22,.12);let x=new R(new Ce(.04,.045,2.15,8),u);x.position.set(0,1.16,1.68);let M=new R(new re(.76,1.25,.08),ke(1976635,{roughness:.95}));M.position.set(0,.78,1);let E=new R(new Ce(.11,.13,1.25,8),d);E.position.set(-.46,.78,1.05),E.rotation.z=-.18;let b=E.clone();b.position.x=.46,b.rotation.z=.18;let T=i();T.position.set(0,1.93,1.56),r.add(p,f,_,g,v,x,M,E,b,T),[-1.12,1.12].forEach(I=>{let D=new R(new Ce(.035,.04,1.15,8),u);D.position.set(I,.66,1.62),D.castShadow=!0,r.add(D)})}let a=new De;{let l=Hn((H,X)=>{H.fillStyle="#b68456",H.fillRect(0,0,X,X);for(let oe=0;oe<8;oe++)H.fillStyle=oe%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",H.fillRect(0,oe*32,X,29),H.fillStyle="#6b4226",H.fillRect(0,oe*32+29,X,3)}),h=Hn((H,X)=>{H.fillStyle="#6d3a24",H.fillRect(0,0,X,X);for(let oe=0;oe<10;oe++)H.fillStyle="#432214",H.fillRect(0,oe*25.6+22,X,3)}),d=ke(16777215,{map:l,roughness:.84}),u=ke(5123865,{roughness:.86}),p=ke(16777215,{map:h,roughness:.82}),m=ke(7898779,{roughness:.9,flatShading:!0}),y=new R(new re(3.4,.24,3.4),m);y.position.set(0,.12,0),y.receiveShadow=!0,y.castShadow=!0;let f=new R(new re(2.9,1.65,2.8),d);f.position.set(0,1.06,0),f.castShadow=!0,f.receiveShadow=!0,a.add(y,f),[[-1.45,-1.4],[1.45,-1.4],[-1.45,1.4],[1.45,1.4]].forEach(([H,X])=>{let oe=new R(new re(.18,1.7,.18),u);oe.position.set(H,1.06,X),oe.castShadow=!0,a.add(oe)});let _=new R(new re(3.08,.12,.14),u);_.position.set(0,1.88,1.4);let g=new R(new re(2.05,.16,3.3),p);g.position.set(-.85,2.34,0),g.rotation.z=.56,g.castShadow=!0;let v=new R(new re(2.05,.16,3.3),p);v.position.set(.85,2.34,0),v.rotation.z=-.56,v.castShadow=!0;let x=new $i;x.moveTo(-1.45,0),x.lineTo(1.45,0),x.lineTo(0,.96),x.closePath();let M=new cn(x,{depth:2.78,bevelEnabled:!1});M.translate(0,1.88,-1.39);let E=new R(M,ke(14202249,{roughness:.85})),b=new R(new re(.58,2.75,.58),m);b.position.set(1.22,1.61,-.55),b.castShadow=!0;let T=new R(new re(.7,.14,.7),m);T.position.set(1.22,3.01,-.55);let I=new R(new re(.78,1.24,.12),u);I.position.set(-.45,.86,1.42);let D=new R(new re(1.1,.14,.5),u);D.position.set(-.45,.14,1.65);let V=t(.76,.68,5387035);V.position.set(.65,1.11,1.41);let L=t(.84,.72,5387035);L.rotation.y=Math.PI/2,L.position.set(-1.46,1.11,0);let U=i();U.position.set(-.98,1.31,1.48),a.add(_,g,v,E,b,T,I,D,V,L,U)}let o=new De;{let l=ke(6583435,{roughness:.9,flatShading:!0}),h=ke(9741240,{roughness:.85}),d=ke(15195336,{roughness:.88}),u=ke(4138516,{roughness:.86}),p=ke(3359061,{roughness:.75}),m=new R(new re(4,.3,4),l);m.position.set(0,.15,0),m.receiveShadow=!0,m.castShadow=!0;let y=new R(new re(1.4,.14,.55),h);y.position.set(0,.08,2.2);let f=new R(new re(3.5,1.45,3.2),l);f.position.set(0,1.02,-.1),f.castShadow=!0,f.receiveShadow=!0;let _=new R(new re(3.4,.85,3.1),d);_.position.set(0,2.16,-.1),_.castShadow=!0,o.add(m,y,f,_),[[-1.72,-1.68],[1.72,-1.68],[-1.72,1.48],[1.72,1.48]].forEach(([oe,$])=>{let O=new R(new re(.22,2.35,.22),u);O.position.set(oe,1.46,$),O.castShadow=!0,o.add(O)});let g=new R(new re(3.62,.14,3.32),u);g.position.set(0,1.76,-.1);let v=new $i;v.moveTo(-1.82,0),v.lineTo(1.82,0),v.lineTo(0,1.35),v.closePath();let x=new cn(v,{depth:3.14,bevelEnabled:!1});x.translate(0,2.58,-1.67);let M=new R(x,d),E=new R(new re(2.55,.18,3.65),p);E.position.set(-1.05,3.2,-.1),E.rotation.z=.65,E.castShadow=!0;let b=new R(new re(2.55,.18,3.65),p);b.position.set(1.05,3.2,-.1),b.rotation.z=-.65,b.castShadow=!0;let T=new R(new re(.76,2.4,.76),l);T.position.set(1.52,1.34,-.65),T.castShadow=!0;let I=new R(new re(.58,1.85,.58),l);I.position.set(1.52,3.14,-.65),I.castShadow=!0;let D=new R(new re(.74,.14,.74),h);D.position.set(1.52,4.09,-.65);let V=new R(new re(.92,1.36,.14),u);V.position.set(0,.99,1.51);let L=new R(new re(1.45,.12,.65),p);L.position.set(0,1.8,1.76),L.rotation.x=.22;let U=t(.68,.74,4138516);U.position.set(-1.05,1.09,1.52);let H=t(.68,.74,4138516);H.position.set(1.05,1.09,1.52);let X=t(.64,.64,4138516);X.position.set(0,2.19,1.46),o.add(g,M,E,b,T,I,D,V,L,U,H,X),[-.78,.78].forEach(oe=>{let $=i(16707722,16096779);$.position.set(oe,1.39,1.62);let O=new R(new Ce(.18,.14,.26,8),h);O.position.set(oe*1.15,.44,1.75);let k=new R(new Ut(.24,0),ke(1483594));k.position.set(oe*1.15,.66,1.75),o.add($,O,k)})}let c={1:n,2:r,3:a,4:o};return Object.values(c).forEach(l=>{l.visible=!1,l.traverse(h=>{h.isMesh&&s(h,"tent")}),e.add(l)}),n.visible=!0,{group:e,levels:c}}var Dn=[{lv:1,name:"\u5192\u96AA\u5E06\u5E03\u5E33\u7BF7",size:6,wallH:3.8,camD:17.8,targetY:1.45,floorTex:"woodFloor",floorBaseColor:4929057,wallTex:"wallCanvas",trimColor:8740412,showBackWin:!1,showSideWin:!1,showBaseboard:!1},{lv:2,name:"\u96D9\u5C64\u5E06\u5E03\u5927\u5E33\u7BF7",size:7,wallH:4.2,camD:18.6,targetY:1.5,floorTex:"woodFloor",floorBaseColor:6044193,wallTex:"wallCanvas",trimColor:7029286,showBackWin:!0,showSideWin:!1,showBaseboard:!0},{lv:3,name:"\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B",size:8,wallH:4.6,camD:19.5,targetY:1.6,floorTex:"woodFloor",floorBaseColor:6044193,wallTex:"wallWood",trimColor:7029286,showBackWin:!0,showSideWin:!1,showBaseboard:!0},{lv:4,name:"\u77F3\u780C\u838A\u5712\u5B85\u90B8",size:9.5,wallH:5.2,camD:21.2,targetY:1.75,floorTex:"stoneFloor",floorBaseColor:4674921,wallTex:"wallWood",trimColor:4860950,showBackWin:!0,showSideWin:!0,showBaseboard:!0}],Un=[{id:"bed",name:"\u6696\u85CD\u7761\u888B\u5E8A",icon:"\u{1F6CF}\uFE0F",defaultX:-2.2,defaultZ:-2.2,halfW:.8,halfD:1.1},{id:"rug",name:"\u6696\u6A58\u7DE8\u7E54\u5730\u6BEF",icon:"\u{1F9F6}",defaultX:.5,defaultZ:.5,halfW:1.35,halfD:1.05},{id:"lantern",name:"\u9B54\u6676\u71DF\u71C8\u67B6",icon:"\u{1F3EE}",defaultX:-3,defaultZ:1.8,halfW:.52,halfD:.38},{id:"table",name:"\u539F\u6728\u5C0F\u8336\u51E0",icon:"\u{1FA91}",defaultX:.5,defaultZ:.5,halfW:.72,halfD:.72},{id:"plant",name:"\u7FE0\u7DA0\u76C6\u683D",icon:"\u{1FAB4}",defaultX:2.8,defaultZ:-2.6,halfW:.42,halfD:.42},{id:"trophy",name:"\u9EC3\u91D1\u9B54\u6676",icon:"\u{1F48E}",defaultX:2.8,defaultZ:2.4,halfW:.4,halfD:.4},{id:"hearth",name:"\u77F3\u780C\u6696\u58C1\u7210",icon:"\u{1F525}",defaultX:1,defaultZ:-3.2,halfW:.8,halfD:.45},{id:"chest",name:"\u9435\u7B8D\u5132\u7269\u7BB1",icon:"\u{1F4E6}",defaultX:-3,defaultZ:.2,halfW:.52,halfD:.36}];function rd({scene:s,camera:e,controls:t,canvas:i,store:n,onOpenChest:r,onExit:a}){let o={woodFloor:Hn((Q,fe)=>{Q.fillStyle="#b78352",Q.fillRect(0,0,fe,fe);for(let le=0;le<fe;le+=32)Q.fillStyle=le/32%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)",Q.fillRect(0,le,fe,30),Q.fillStyle="rgba(65,34,12,0.35)",Q.fillRect(0,le+30,fe,2),Q.fillRect(le*7%180+36,le,2,30)},3,3),stoneFloor:Hn((Q,fe)=>{Q.fillStyle="#64748b",Q.fillRect(0,0,fe,fe);for(let le=0;le<fe;le+=64)for(let Ue=0;Ue<fe;Ue+=64)Q.fillStyle=(Ue+le)/64%2===0?"#7c8ea3":"#6c7e93",Q.fillRect(Ue+2,le+2,60,60)},3,3),wallWood:Hn((Q,fe)=>{Q.fillStyle="#d9b991",Q.fillRect(0,0,fe,fe);for(let le=0;le<fe;le+=32)Q.fillStyle=le/32%2===0?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.05)",Q.fillRect(le,0,30,fe),Q.fillStyle="rgba(92,55,25,0.22)",Q.fillRect(le+30,0,2,fe)},3,1.5),wallCanvas:Hn((Q,fe)=>{Q.fillStyle="#efe2cc",Q.fillRect(0,0,fe,fe),Q.strokeStyle="rgba(140,105,65,0.12)";for(let le=0;le<fe;le+=16)Q.beginPath(),Q.moveTo(le,0),Q.lineTo(le,fe),Q.stroke(),Q.beginPath(),Q.moveTo(0,le),Q.lineTo(fe,le),Q.stroke()},3,2.5),rug:Hn((Q,fe)=>{Q.fillStyle="#ea580c",Q.fillRect(0,0,fe,fe),Q.strokeStyle="#fde68a",Q.lineWidth=10,Q.strokeRect(18,18,fe-36,fe-36),Q.fillStyle="#fed7aa",Q.beginPath(),Q.moveTo(fe/2,48),Q.lineTo(fe-48,fe/2),Q.lineTo(fe/2,fe-48),Q.lineTo(48,fe/2),Q.closePath(),Q.fill()},1,1)},c=new De;c.visible=!1,s.add(c);let l=ke(6044193,{roughness:.9}),h=new R(new re(1,.4,1),l);h.position.y=-.2,h.receiveShadow=!0,c.add(h);let d=ke(16777215,{map:o.woodFloor,roughness:.78}),u=new R(new re(1,.04,1),d);u.position.y=.02,u.receiveShadow=!0,c.add(u);let p=new rr(8,8,6220500,9741240);p.position.y=.045,p.material.transparent=!0,p.material.opacity=.35,p.visible=!1,c.add(p);let m=ke(16777215,{map:o.wallWood,roughness:.85}),y=new R(new re(1,1,.2),m);y.receiveShadow=!0,y.castShadow=!0;let f=new R(new re(.2,1,1),m);f.receiveShadow=!0,f.castShadow=!0,c.add(y,f);let _=ke(7029286,{roughness:.85}),g=new R(new re(.26,1,.26),_),v=new R(new re(1,.16,.26),_),x=new R(new re(.26,.16,1),_),M=new R(new re(1,.36,.08),_),E=new R(new re(.08,.36,1),_);c.add(g,v,x,M,E);let b=()=>{let Q=new De,fe=new R(new re(1.8,1.55,.24),_),le=new R(new re(1.48,1.26,.26),ke(1981023,{emissive:3718648,emissiveIntensity:.45,roughness:.2})),Ue=new R(new re(1.52,.07,.28),_),Xe=new R(new re(.07,1.28,.28),_);return Q.add(fe,le,Ue,Xe),Q},T=b(),I=b();I.rotation.y=Math.PI/2,c.add(T,I);let D=new De,V=new Ft({color:16498468,side:hn}),L=new R(new Kt(1,.08),V);L.rotation.x=-Math.PI/2;let U=new R(new Kt(1,.08),V);U.rotation.x=-Math.PI/2;let H=new R(new Kt(.08,1),V);H.rotation.x=-Math.PI/2;let X=new R(new Kt(.08,1),V);X.rotation.x=-Math.PI/2,D.add(L,U,H,X),D.position.y=.065,D.visible=!1,c.add(D);let oe=[];function $(Q){let fe=new De,le=ke(9263922,{roughness:.85}),Ue=ke(5387035,{roughness:.88}),Xe=ke(4674921,{roughness:.35,metalness:.8});if(Q==="bed"){let C=new R(new re(1.5,.26,2.1),Ue);C.position.y=.2,C.castShadow=!0;let j=new R(new re(1.5,.72,.14),Ue);j.position.set(0,.52,-.98),j.castShadow=!0;let se=new R(new re(1.36,.2,1.92),ke(16317180));se.position.y=.4;let he=new R(new re(1.4,.22,1.3),ke(165063,{roughness:.85}));he.position.set(0,.42,.32),he.castShadow=!0;let de=new R(new re(.86,.14,.42),ke(16708551));de.position.set(0,.54,-.68),fe.add(C,j,se,he,de)}else if(Q==="rug"){let C=new R(new re(2.6,.03,2),ke(16777215,{map:o.rug,roughness:.95}));C.position.y=.045,C.receiveShadow=!0,fe.add(C)}else if(Q==="lantern"){let C=new R(new Ce(.24,.3,.14,8),Ue);C.position.y=.1;let j=new R(new Ce(.05,.06,1.7,8),Ue);j.position.y=.95,j.castShadow=!0;let se=new R(new re(.45,.06,.06),Ue);se.position.set(.18,1.75,0);let he=new R(new Pt(.18,0),ke(6220500,{emissive:1357990,emissiveIntensity:1.8,roughness:.2}));he.position.set(.36,1.52,0),fe.add(C,j,se,he),oe.push({type:"spin",mesh:he})}else if(Q==="table"){let C=new R(new Ce(.68,.68,.08,16),le);C.position.y=.62,C.castShadow=!0;let j=new R(new Ce(.08,.14,.58,8),Ue);j.position.y=.31,j.castShadow=!0;let se=new R(new Ce(.09,.08,.16,10),ke(3718648));se.position.set(.18,.74,.12);let he=new R(new re(.34,.06,.24),ke(11817737));he.position.set(-.18,.69,-.08),he.rotation.y=.35,fe.add(C,j,se,he)}else if(Q==="plant"){let C=new R(new Ce(.28,.2,.36,12),ke(11817737));C.position.y=.21,C.castShadow=!0,fe.add(C);for(let j=0;j<6;j++){let se=j/6*Math.PI*2,he=new R(new gt(.16,.56,5),ke(j%2===0?2278750:1483594));he.position.set(Math.cos(se)*.12,.54,Math.sin(se)*.12),he.rotation.z=-Math.cos(se)*.45,he.rotation.x=Math.sin(se)*.45,he.castShadow=!0,fe.add(he)}}else if(Q==="trophy"){let C=new R(new Ce(.28,.34,.62,8),ke(4674921));C.position.y=.33,C.castShadow=!0;let j=new R(new Pt(.24,0),ke(16436245,{emissive:16096779,emissiveIntensity:1.2,metalness:.4,roughness:.18}));j.position.y=.94,fe.add(C,j),oe.push({type:"spin",mesh:j})}else if(Q==="hearth"){let C=ke(6583435,{roughness:.92,flatShading:!0}),j=new R(new re(1.5,1.35,.72),C);j.position.y=.7,j.castShadow=!0;let se=new R(new re(.75,2.1,.55),C);se.position.y=2.3,se.castShadow=!0;let he=new R(new re(.85,.65,.25),ke(988970));he.position.set(0,.42,.28);let de=new R(new gt(.24,.46,7),new Ft({color:16747039}));de.position.set(0,.36,.32),fe.add(j,se,he,de),oe.push({type:"flame",mesh:de})}else if(Q==="chest"){let C=new R(new re(.95,.56,.62),Ue);C.position.y=.31,C.castShadow=!0;let j=new R(new re(.97,.1,.64),Xe);j.position.y=.44;let se=new R(new re(.14,.18,.06),ke(16436245,{metalness:.7,roughness:.3}));se.position.set(0,.42,.32),fe.add(C,j,se)}return fe}let O=0,k=Dn[0].size,G=Dn[0].wallH,Z=k/2,_e=!1,w=null,A=null,F=new Map;function ne(Q,fe=0){let le=Un.find(C=>C.id===Q);if(!le)return{hw:.6,hd:.6};let Ue=Math.abs(Math.cos(fe)),Xe=Math.abs(Math.sin(fe));return{hw:le.halfW*Ue+le.halfD*Xe,hd:le.halfW*Xe+le.halfD*Ue}}function N(Q,fe,le,Ue,Xe=!1){let{hw:C,hd:j}=ne(Q,fe),he=Dn[O].showBaseboard?.08:.04,de=-Z+he+C,Ae=Z-.04-C,Oe=-Z+he+j,Ge=Z-.04-j,Ve=Xe?Math.round(le*2)/2:le,je=Xe?Math.round(Ue*2)/2:Ue;return{x:xt.clamp(Ve,de,Ae),z:xt.clamp(je,Oe,Ge)}}let ie="";function z(){let Q={};F.forEach((le,Ue)=>{Q[Ue]={x:Math.round(le.group.position.x*1e3)/1e3,z:Math.round(le.group.position.z*1e3)/1e3,rotRad:Math.round((Number(le.rotRad)||0)*1e4)/1e4}});let fe={placed:Q,themeIdx:A};ie=JSON.stringify(fe),n.saveTentLayout(fe)}function W(){if(!w||!F.has(w)){D.visible=!1;return}let Q=F.get(w),{hw:fe,hd:le}=ne(w,Q.rotRad),Ue=fe*2,Xe=le*2;L.scale.set(Ue+.08,1,1),L.position.set(0,0,-le),U.scale.set(Ue+.08,1,1),U.position.set(0,0,le),H.scale.set(1,Xe+.08,1),H.position.set(-fe,0,0),X.scale.set(1,Xe+.08,1),X.position.set(fe,0,0),D.position.set(Q.group.position.x,.065,Q.group.position.z),D.visible=!0}let J=document.getElementById("tentFurnCatalog"),ce=document.getElementById("tentSelBar"),ee=document.getElementById("tentSelTitle"),S=document.getElementById("tentLevelBadge"),ae=document.getElementById("btnRotateFloat"),Y=document.getElementById("tentRotSlider"),te=document.getElementById("tentRotDeg");function ye(){if(!w||!F.has(w))return;let Q=F.get(w),fe=(Math.round((Number(Q.rotRad)||0)*180/Math.PI)%360+360)%360;Y&&document.activeElement!==Y&&(Y.value=String(fe)),te&&(te.textContent=`${fe}\xB0`)}function we(){if(J)if(J.innerHTML=Un.map(Q=>{let fe=F.has(Q.id),le=w===Q.id;return`<button type="button" class="tent-furn-chip ${fe?"placed":""} ${le?"selected":""}" data-fid="${Q.id}"><span>${Q.icon}</span><small>${Q.name}</small></button>`}).join(""),J.querySelectorAll("[data-fid]").forEach(Q=>{Q.onclick=()=>Ie(Q.dataset.fid)}),w&&F.has(w)){let Q=Un.find(fe=>fe.id===w);ce.classList.add("show"),ee.textContent=`${Q.icon} ${Q.name}`,ye()}else ce.classList.remove("show")}function be(Q){w=Q,p.visible=!!Q,W(),we()}function Ie(Q){let fe=Un.find(le=>le.id===Q);if(fe)if(F.has(Q))be(Q),n.toast(`\u5DF2\u9078\u53D6\u300C${fe.name}\u300D\uFF0C\u518D\u6309\u4F4F\u50A2\u4FF1\u5373\u53EF\u62D6\u79FB`);else{let le=$(Q),Ue=N(Q,0,fe.defaultX,fe.defaultZ,!1);le.position.set(Ue.x,0,Ue.z),le.traverse(Xe=>{Xe.isMesh&&(Xe.userData.furnId=Q)}),c.add(le),F.set(Q,{group:le,rotRad:0}),be(Q),z(),n.toast(`\u5DF2\u64FA\u653E\u300C${fe.name}\u300D`)}}function Be(){F.forEach(fe=>c.remove(fe.group)),F.clear();let Q=n.camp.tentLayout||null;ie=JSON.stringify(Q),Q&&Q.placed&&typeof Q.placed=="object"?(A=typeof Q.themeIdx=="number"?Q.themeIdx:null,Object.entries(Q.placed).forEach(([fe,le])=>{if(!Un.some(j=>j.id===fe))return;let Ue=$(fe),Xe=Number.isFinite(Number(le.rotRad))?Number(le.rotRad):(Number(le.rotIdx)||0)*(Math.PI/2),C=N(fe,Xe,Number(le.x)||0,Number(le.z)||0,!1);Ue.position.set(C.x,0,C.z),Ue.rotation.y=Xe,Ue.traverse(j=>{j.isMesh&&(j.userData.furnId=fe)}),c.add(Ue),F.set(fe,{group:Ue,rotRad:Xe})})):(A=null,["rug","bed","table","lantern","plant","chest"].forEach(fe=>{let le=Un.find(C=>C.id===fe),Ue=$(fe),Xe=N(fe,0,le.defaultX,le.defaultZ,!1);Ue.position.set(Xe.x,0,Xe.z),Ue.traverse(C=>{C.isMesh&&(C.userData.furnId=fe)}),c.add(Ue),F.set(fe,{group:Ue,rotRad:0})})),we()}function Pe(){let Q=Dn[O],le=window.innerWidth/Math.max(1,window.innerHeight)<1?Q.camD:Q.camD*.76;t.target.set(0,Q.targetY,0),e.position.set(le*.58,Q.targetY+le*.58,le*.58),t.minDistance=8,t.maxDistance=30,t.minPolarAngle=Math.PI*.16,t.maxPolarAngle=Math.PI*.44,t.minAzimuthAngle=Math.PI*.06,t.maxAzimuthAngle=Math.PI*.44,t.enablePan=!1,t.update()}function q(Q){Q===0?(d.map=o.woodFloor,m.map=o.wallWood):Q===1?(d.map=o.woodFloor,m.map=o.wallCanvas):(d.map=o.stoneFloor,m.map=o.wallWood),d.map.repeat.set(k/2.6,k/2.6),m.map.repeat.set(k/2.6,G/3),d.needsUpdate=!0,m.needsUpdate=!0}let ve=-1;function Re(Q){let fe=Math.max(0,Math.min(Dn.length-1,(Q||1)-1));if(fe===ve)return;ve=fe,O=fe;let le=Dn[fe];k=le.size,G=le.wallH,Z=k/2,h.scale.set(k+.4,1,k+.4),l.color.setHex(le.floorBaseColor),u.scale.set(k,1,k),d.map=o[le.floorTex],d.map.repeat.set(k/2.6,k/2.6),d.needsUpdate=!0,y.scale.set(k+.2,G,1),y.position.set(0,G/2,-Z-.1),f.scale.set(1,G,k+.2),f.position.set(-Z-.1,G/2,0),m.map=o[le.wallTex],m.map.repeat.set(k/2.6,G/3),m.needsUpdate=!0,A!==null&&q(A),_.color.setHex(le.trimColor),g.scale.set(1,G+.12,1),g.position.set(-Z-.09,G/2+.04,-Z-.09),v.scale.set(k+.28,1,1),v.position.set(0,G+.04,-Z-.1),x.scale.set(1,1,k+.28),x.position.set(-Z-.1,G+.04,0),M.visible=le.showBaseboard,E.visible=le.showBaseboard,M.scale.set(k,1,1),M.position.set(0,.2,-Z+.02),E.scale.set(1,1,k),E.position.set(-Z+.02,.2,0),T.visible=le.showBackWin,le.showBackWin&&T.position.set(-1,2.6,-Z-.09),I.visible=le.showSideWin,le.showSideWin&&I.position.set(-Z-.09,2.6,.8);let Ue=p.visible;c.remove(p),p=new rr(k,Math.round(k),6220500,9741240),p.position.y=.045,p.material.transparent=!0,p.material.opacity=.35,p.visible=Ue,c.add(p),F.forEach((Xe,C)=>{let j=N(C,Xe.rotRad,Xe.group.position.x,Xe.group.position.z,!1);Xe.group.position.set(j.x,0,j.z)}),W(),S&&(S.textContent=`\u26FA Lv.${le.lv} ${le.name} (${le.size}\xD7${le.size})`)}let ue=new vs,xe=new ge,Me=new $t(new P(0,1,0),-.04),ot=new P,it=new P,B=null,Ee=null,He=!1,ze=Q=>{xe.x=Q.clientX/window.innerWidth*2-1,xe.y=-(Q.clientY/window.innerHeight)*2+1,ue.setFromCamera(xe,e)},K=()=>{let Q=[];return F.forEach(fe=>fe.group.traverse(le=>{le.isMesh&&Q.push(le)})),Q};i.addEventListener("pointerdown",Q=>{if(_e&&(B={x:Q.clientX,y:Q.clientY},He=!1,w&&F.has(w))){ze(Q);let fe=ue.intersectObjects(K(),!1);if(fe.length>0&&fe[0].object.userData.furnId===w){Ee=w,t.enabled=!1;let le=F.get(Ee);ue.ray.intersectPlane(Me,ot)?it.set(le.group.position.x-ot.x,0,le.group.position.z-ot.z):it.set(0,0,0);try{i.setPointerCapture(Q.pointerId)}catch{}Q.stopPropagation()}}},{capture:!0}),i.addEventListener("pointermove",Q=>{if(!(!_e||!Ee||!F.has(Ee))&&(ze(Q),ue.ray.intersectPlane(Me,ot))){let fe=F.get(Ee),le=N(Ee,fe.rotRad,ot.x+it.x,ot.z+it.z,!0);(fe.group.position.x!==le.x||fe.group.position.z!==le.z)&&(fe.group.position.set(le.x,0,le.z),D.position.set(le.x,.065,le.z),He=!0)}});let nt=Q=>{if(!_e)return;if(Ee){Ee=null,t.enabled=!0;try{i.releasePointerCapture(Q.pointerId)}catch{}He&&(z(),n.toast("\u5DF2\u79FB\u52D5\u4F4D\u7F6E")),B=null;return}if(!B||Math.hypot(Q.clientX-B.x,Q.clientY-B.y)>8){B=null;return}B=null,ze(Q);let fe=ue.intersectObjects(K(),!1);if(fe.length>0&&fe[0].object.userData.furnId){let le=fe[0].object.userData.furnId;if(le!==w){let Ue=Un.find(Xe=>Xe.id===le);be(le),Ue&&n.toast(`\u5DF2\u9078\u53D6\u300C${Ue.name}\u300D\uFF0C\u518D\u6309\u4F4F\u50A2\u4FF1\u5373\u53EF\u62D6\u79FB`)}}else w&&be(null)};i.addEventListener("pointerup",nt),i.addEventListener("pointercancel",()=>{Ee&&(Ee=null,t.enabled=!0),B=null});let et=(Q,fe=!0)=>{if(!w||!F.has(w))return;let le=F.get(w),Ue=(Math.round(Number(Q)||0)%360+360)%360;le.rotRad=Ue*(Math.PI/180),le.group.rotation.y=le.rotRad;let Xe=N(w,le.rotRad,le.group.position.x,le.group.position.z,!1);le.group.position.set(Xe.x,0,Xe.z),W(),Y&&document.activeElement!==Y&&(Y.value=String(Ue)),te&&(te.textContent=`${Ue}\xB0`),fe&&z()},lt=0,ri=Q=>{Q&&(Q.stopPropagation(),Q.preventDefault());let fe=Date.now();if(fe-lt<140||(lt=fe,!w||!F.has(w)))return;let le=F.get(w),Ue=Math.round((Number(le.rotRad)||0)*180/Math.PI);et(Ue+15,!0)};Y&&(Y.addEventListener("pointerdown",Q=>Q.stopPropagation()),Y.addEventListener("input",()=>et(Y.value,!1)),Y.addEventListener("change",()=>et(Y.value,!0))),ae&&(ae.addEventListener("pointerdown",Q=>Q.stopPropagation()),ae.addEventListener("pointerup",ri),ae.onclick=ri);let qt=document.getElementById("btnTentStore");qt&&(qt.onclick=()=>{if(!w||!F.has(w))return;let Q=F.get(w);c.remove(Q.group),F.delete(w),be(null),z(),n.toast("\u5DF2\u6536\u8D77\u50A2\u4FF1")});let St=document.getElementById("btnTentDone");St&&(St.onclick=()=>be(null));let Tt=document.getElementById("btnTentResetCam");Tt&&(Tt.onclick=()=>Pe());let Ui=document.getElementById("btnTentTheme");Ui&&(Ui.onclick=()=>{A=((A??0)+1)%3,q(A),z(),n.toast(["\u4E3B\u984C\uFF1A\u6EAB\u99A8\u539F\u6728\u5C0F\u5C4B","\u4E3B\u984C\uFF1A\u7D93\u5178\u7C73\u767D\u5E06\u5E03\u5E33\u7BF7","\u4E3B\u984C\uFF1A\u5192\u96AA\u77F3\u78DA\u5730\u677F"][A])});let ai=document.getElementById("btnExitTent");ai&&(ai.onclick=()=>{be(null),a&&a()});let di=document.getElementById("btnTentChest");di&&(di.onclick=()=>r&&r()),Be(),Re(n.getTentLevel());let ui=new P,bi=-9999,Ss=-9999;function Ts(){if(Ee)return;JSON.stringify(n.camp.tentLayout||null)!==ie&&(Be(),q(A!==null?A:Dn[O].theme))}return{tentGroup:c,applyLevel:Re,resetCamera:Pe,syncFromState:Ts,setActive(Q){_e=Q,c.visible=Q;let fe=document.getElementById("tentDecorOverlay");fe&&fe.classList.toggle("show",Q);let le=document.querySelector(".top-hud");le&&(le.style.display=Q?"none":"");let Ue=document.querySelector(".control-hint");Ue&&(Ue.style.display=Q?"none":""),Q?(Ts(),Re(n.getTentLevel()),Pe()):(be(null),t.enablePan=!0,ae&&ae.classList.remove("show"))},update(Q,fe){if(_e&&(oe.forEach(le=>{le.type==="spin"&&(le.mesh.rotation.y+=Q*1.4),le.type==="flame"&&le.mesh.scale.set(1,.85+Math.sin(fe*10)*.2,1)}),ae))if(w&&F.has(w)&&!Ee){let le=F.get(w);ui.set(le.group.position.x,.06,le.group.position.z).project(e);let Ue=Math.round((ui.x*.5+.5)*window.innerWidth),Xe=Math.round((-ui.y*.5+.5)*window.innerHeight+42);(Math.abs(Ue-bi)>=1||Math.abs(Xe-Ss)>=1)&&(bi=Ue,Ss=Xe,ae.style.left=`${Ue}px`,ae.style.top=`${Xe}px`),ae.classList.add("show")}else ae.classList.remove("show")}}}var dn=[{id:"tent",label:"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1",pos:new P(1.2,0,-11),labelY:2.8},{id:"farm",label:"\u{1F331} \u6236\u5916\u8FB2\u5730",pos:new P(-2.4,0,-1.8),labelY:3.3},{id:"campfire",label:"\u{1F525} \u71DF\u706B\uFF06\u6599\u7406",pos:new P(3.4,0,-7.2),labelY:2.2},{id:"animals",label:"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834",pos:new P(-2.4,0,5.2),labelY:.7},{id:"merchant",label:"\u2693 \u78BC\u982D\u5546\u5E97",pos:new P(-2.8,0,-12.8),labelY:2.3},{id:"airship",label:"\u{1F388} \u98DB\u8247\u78BC\u982D",pos:new P(7.5,.2,-1.6),labelY:2.9}];function kp(s){s&&s.traverse(e=>{e.geometry&&typeof e.geometry.dispose=="function"&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>{i&&(e.isSprite&&i.map&&typeof i.map.dispose=="function"&&i.map.dispose(),typeof i.dispose=="function"&&i.dispose())})})}function Ms(s){if(s)for(;s.children.length;){let e=s.children[0];s.remove(e),kp(e)}}function Ht(s,e,t=1,i=1){let n=document.createElement("canvas");n.width=s,n.height=s;let r=n.getContext("2d");e(r,s);let a=new Pn(n);return a.wrapS=on,a.wrapT=on,a.repeat.set(t,i),a.colorSpace=_t,a.needsUpdate=!0,a}var Fe=(()=>{let s=(x,M,E,b,T,I)=>{let D=x.createRadialGradient(M,E,0,M,E,b);D.addColorStop(0,T),D.addColorStop(1,I),x.fillStyle=D,x.beginPath(),x.arc(M,E,b,0,Math.PI*2),x.fill()},e=(x,M,E,b,T,I,D)=>{let V=[0],L=[0];E-T<0&&V.push(M),E+T>M&&V.push(-M),b-T<0&&L.push(M),b+T>M&&L.push(-M);for(let U of V)for(let H of L)s(x,E+U,b+H,T,I,D)},t=Ht(1024,(x,M)=>{x.fillStyle="#3f8258",x.fillRect(0,0,M,M);for(let E=0;E<140;E++){let b=(Math.sin(E*12.9898)*43758.5453%1+1)%1*M,T=(Math.sin(E*78.233)*19283.13%1+1)%1*M,I=48+E%64;e(x,M,b,T,I,E%2===0?"rgba(92,168,112,0.18)":"rgba(38,88,56,0.16)","rgba(63,130,88,0)")}for(let E=0;E<520;E++){let b=(Math.sin(E*45.1)*9182.3%1+1)%1*M,T=(Math.sin(E*91.7)*3719.7%1+1)%1*M,I=6+E%10;e(x,M,b,T,I,E%3===0?"rgba(167,243,208,0.14)":"rgba(74,158,104,0.16)","rgba(63,130,88,0)")}x.lineCap="round";for(let E=0;E<900;E++){let b=(Math.sin(E*27.3+.7)*51823.7%1+1)%1*M,T=(Math.sin(E*63.9+1.9)*29173.3%1+1)%1*M,I=7+E%9,D=((Math.sin(E*11.1)+1)*.5-.5)*6,V=E%3===0?"rgba(134,239,172,0.22)":E%2===0?"rgba(52,120,76,0.25)":"rgba(92,175,118,0.22)",L=[0],U=[0];b-I<0&&L.push(M),b+I>M&&L.push(-M),T-I<0&&U.push(M),T+I>M&&U.push(-M),x.strokeStyle=V,x.lineWidth=1.6+E%2*.8;for(let H of L)for(let X of U)x.beginPath(),x.moveTo(b+H,T+X),x.lineTo(b+H+D,T+X-I),x.stroke()}},4,4);t.anisotropy=4;let i=Ht(256,(x,M)=>{x.fillStyle="#cfd8e3",x.fillRect(0,0,M,M);for(let E=0;E<80;E++){let b=(Math.sin(E*19.7)*24182.3%1+1)%1*M,T=(Math.sin(E*53.3)*17192.7%1+1)%1*M,I=16+E%28;s(x,b,T,I,E%2===0?"rgba(100,116,139,0.22)":"rgba(248,250,252,0.24)","rgba(207,216,227,0)")}for(let E=0;E<140;E++){let b=(Math.sin(E*31.3)*11923.1%1+1)%1*M,T=(Math.sin(E*67.1)*28192.7%1+1)%1*M;s(x,b,T,4+E%5,"rgba(255,255,255,0.16)","rgba(255,255,255,0)")}},2,2),n=Ht(256,(x,M)=>{x.fillStyle="#9b6d43",x.fillRect(0,0,M,M);let E=32;for(let b=0;b<M/E;b++){let T=b*E,I=x.createLinearGradient(0,T,0,T+E);I.addColorStop(0,"rgba(69,26,3,0.16)"),I.addColorStop(.15,b%2===0?"rgba(255,235,205,0.07)":"rgba(69,26,3,0.04)"),I.addColorStop(.85,"rgba(0,0,0,0)"),I.addColorStop(1,"rgba(45,20,6,0.26)"),x.fillStyle=I,x.fillRect(0,T,M,E);for(let D=0;D<10;D++)s(x,(D*37+b*23)%M,T+8+D*7%16,14,"rgba(69,26,3,0.08)","rgba(69,26,3,0)")}},1,1),r=Ht(256,(x,M)=>{let b=M/8;for(let T=0;T<8;T++){let I=x.createLinearGradient(T*b,0,(T+1)*b,0),D=T%2===0?"#dc2626":"#fef3c7",V=T%2===0?"#b91c1c":"#fde68a";I.addColorStop(0,V),I.addColorStop(.5,D),I.addColorStop(1,V),x.fillStyle=I,x.fillRect(T*b,0,b+1,M)}},1,1),a=Ht(128,(x,M)=>{x.fillStyle="#ffffff",x.fillRect(0,0,M,M);for(let E=0;E<M;E+=20){let b=x.createLinearGradient(0,E,0,E+20);b.addColorStop(0,"rgba(0,0,0,0.14)"),b.addColorStop(.5,"rgba(0,0,0,0)"),b.addColorStop(1,"rgba(0,0,0,0.14)"),x.fillStyle=b,x.fillRect(0,E,M,20)}for(let E=0;E<40;E++)s(x,E*37%M,E*53%M,6,"rgba(0,0,0,0.08)","rgba(0,0,0,0)")},1,1),o=Ht(256,(x,M)=>{let E=x.createLinearGradient(0,0,0,M);E.addColorStop(0,"#d6c5b8"),E.addColorStop(.6,"#c2ac9b"),E.addColorStop(1,"#a68e7c"),x.fillStyle=E,x.fillRect(0,0,M,M);for(let b=0;b<M;b+=64)x.fillStyle="rgba(80,60,45,0.12)",x.fillRect(b,0,2,M);for(let b=0;b<40;b++)s(x,b*41%M,b*67%M,18,"rgba(255,248,242,0.1)","rgba(255,248,242,0)")},1,1),c=Ht(128,(x,M)=>{x.fillStyle="#ffffff",x.fillRect(0,0,M,M);for(let E=0;E<55;E++){let b=(Math.sin(E*19.1)*19283.7%1+1)%1*M,T=(Math.sin(E*47.7)*43758.5%1+1)%1*M;s(x,b,T,14,E%2===0?"rgba(0,0,0,0.06)":"rgba(255,255,255,0.18)","rgba(255,255,255,0)")}},1,1),l=Ht(128,(x,M)=>{x.fillStyle="#ffffff",x.fillRect(0,0,M,M);for(let E=0;E<65;E++){let b=(Math.sin(E*23.1)*19283.7%1+1)%1*M,T=(Math.sin(E*61.7)*43758.5%1+1)%1*M;s(x,b,T,12,E%2===0?"rgba(0,0,0,0.07)":"rgba(255,255,255,0.14)","rgba(255,255,255,0)")}},1,1),h=Ht(128,(x,M)=>{x.fillStyle="#f8fafc",x.fillRect(0,0,M,M),[[26,30,22],[90,38,24],[54,88,25],[108,98,17]].forEach(([b,T,I])=>{s(x,b,T,I,"rgba(30,41,59,0.94)","rgba(30,41,59,0)")})},1,1),d=Ht(128,(x,M)=>{x.clearRect(0,0,M,M);let E=x.createRadialGradient(M*.5,M*.72,4,M*.5,M*.52,M*.48);E.addColorStop(0,"rgba(255,255,235,1)"),E.addColorStop(.32,"rgba(253,224,71,0.92)"),E.addColorStop(.62,"rgba(249,115,22,0.58)"),E.addColorStop(.88,"rgba(239,68,68,0.14)"),E.addColorStop(1,"rgba(239,68,68,0)"),x.fillStyle=E,x.fillRect(0,0,M,M)},1,1),u=Ht(128,(x,M)=>{x.fillStyle="#6d3b1a",x.fillRect(0,0,M,M);for(let E=0;E<M;E+=12){let b=x.createLinearGradient(E,0,E+12,0);b.addColorStop(0,"rgba(30,15,5,0.22)"),b.addColorStop(.5,"rgba(180,110,60,0.12)"),b.addColorStop(1,"rgba(30,15,5,0.22)"),x.fillStyle=b,x.fillRect(E,0,12,M)}},1,1),p=Ht(128,(x,M)=>{x.fillStyle="#ffffff",x.fillRect(0,0,M,M);for(let E=0;E<70;E++){let b=(Math.sin(E*15.7)*29182.3%1+1)%1*M,T=(Math.sin(E*49.3)*18293.7%1+1)%1*M;s(x,b,T,16,E%2===0?"rgba(20,83,45,0.2)":"rgba(134,239,172,0.18)","rgba(255,255,255,0)")}},1,1),m=Ht(128,(x,M)=>{let E=x.createLinearGradient(0,0,M,M);E.addColorStop(0,"#d4dce6"),E.addColorStop(.5,"#eef2f6"),E.addColorStop(1,"#bfc9d6"),x.fillStyle=E,x.fillRect(0,0,M,M);for(let b=0;b<M;b+=2)x.fillStyle=b%4===0?"rgba(255,255,255,0.12)":"rgba(30,41,59,0.07)",x.fillRect(0,b,M,1)},1,1),y=Ht(128,(x,M)=>{let E=x.createLinearGradient(0,0,0,M);E.addColorStop(0,"#ffffff"),E.addColorStop(1,"#e2e8f0"),x.fillStyle=E,x.fillRect(0,0,M,M);for(let b=0;b<160;b++){let T=(Math.sin(b*31.7)*19283.7%1+1)%1*M,I=(Math.sin(b*73.1)*43758.5%1+1)%1*M;x.fillStyle=b%2===0?"rgba(255,255,255,0.12)":"rgba(15,23,42,0.09)",x.fillRect(T,I,2,2)}},1,1),f=Ht(256,(x,M)=>{x.fillStyle="#e3b57c",x.fillRect(0,0,M,M);let E=8,b=M/E;for(let T=0;T<E;T++){let I=T*b,D=x.createLinearGradient(0,I,0,I+b);D.addColorStop(0,"rgba(120,53,15,0.18)"),D.addColorStop(.14,T%2===0?"rgba(254,243,199,0.16)":"rgba(217,119,6,0.08)"),D.addColorStop(.88,"rgba(0,0,0,0)"),D.addColorStop(1,"rgba(92,45,14,0.24)"),x.fillStyle=D,x.fillRect(0,I,M,b);for(let V=0;V<6;V++)x.fillStyle="rgba(120,53,15,0.12)",x.fillRect((V*43+T*29)%(M-18),I+b*.45,16,1.5)}},1,1),_=Ht(128,(x,M)=>{x.fillStyle="#262c36",x.fillRect(0,0,M,M);for(let E=0;E<220;E++){let b=(Math.sin(E*17.3)*29182.3%1+1)%1*M,T=(Math.sin(E*53.9)*18293.7%1+1)%1*M;x.fillStyle=E%2===0?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.18)",x.fillRect(b,T,2,2)}},1,1),g=Ht(128,(x,M)=>{x.fillStyle="#54ccf6",x.fillRect(0,0,M,M);for(let E=0;E<16;E++)x.fillStyle=E%2===0?"rgba(255,255,255,0.34)":"rgba(224,242,254,0.22)",x.fillRect(E*19%(M-8),E*23%M,5,24)},1,2),v=Ht(128,(x,M)=>{x.fillStyle="#54ccf6",x.fillRect(0,0,M,M);for(let E=0;E<24;E++){let b=(Math.sin(E*17.1)*19283.7%1+1)%1*M,T=(Math.sin(E*43.3)*43758.5%1+1)%1*M;s(x,b,T,12+E%8,"rgba(255,255,255,0.16)","rgba(255,255,255,0)")}},1,1);return{grass:t,rock:i,wood:n,awning:r,soil:a,tent:o,feather:c,fur:l,cowSpots:h,flame:d,bark:u,foliage:p,metalBrushed:m,enamelCoat:y,bambooTop:f,castIron:_,water:g,poolWater:v}})(),Gp=(()=>{let s=new Uint8Array([122,168,216,255]),e=new ya(s,4,1,Hh);return e.minFilter=Jt,e.magFilter=Jt,e.needsUpdate=!0,e})();function me(s,e=.82,t=.06,i={}){if(t>=.38||i.transparent)return new zt({color:s,roughness:e,metalness:t,flatShading:!1,...i});let n={...i};return delete n.roughness,delete n.metalness,new Ra({color:s,gradientMap:Gp,...n})}function Fp(s,e=1.035,t=2498870){if(!s||!s.geometry)return s;let i=new R(s.geometry,new Ft({color:t,side:Gt}));return i.scale.setScalar(e),s.add(i),s}var Fl=new Map;function zp(s){if(!Fl.has(s)){let i=document.createElement("canvas");i.width=128,i.height=128;let n=i.getContext("2d");n.fillStyle="rgba(15, 23, 42, 0.78)",n.beginPath(),n.arc(64,58,44,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(255, 255, 255, 0.75)",n.lineWidth=4,n.stroke(),n.beginPath(),n.moveTo(52,98),n.lineTo(64,118),n.lineTo(76,98),n.closePath(),n.fill(),n.font="54px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(s,64,60);let r=new Pn(i);r.colorSpace=_t,Fl.set(s,r)}let e=new Ys({map:Fl.get(s),transparent:!0,depthTest:!1}),t=new ga(e);return t.scale.set(.46,.46,1),t}function Vp(s,e){let t=vt[s]||vt.chicken,i=new De,n=s==="chicken"||s==="duck",r=n?Fe.feather:s==="cow"?Fe.cowSpots:Fe.fur,a=me(s==="cow"?16777215:t.bodyColor,.74,.04,{map:r}),o=me(t.accentColor,.65,.05),c=me(1777192,.2),l=null,h=null;if(n){let d=new R(new Ut(.28,0),a);d.scale.set(.95,.88,1.2),d.position.y=.28,d.castShadow=!0,i.add(d);for(let y of[-1,1]){let f=new R(new re(.08,.18,.34),a);f.position.set(y*.24,.3,-.02),f.rotation.z=y*-.18,f.rotation.x=.12,f.castShadow=!0,i.add(f);let _=new R(new Ce(.025,.025,.14,5),o);_.position.set(y*.09,.07,.02),i.add(_)}let u=new R(new gt(.11,.22,5),a);u.position.set(0,.37,-.3),u.rotation.x=-.65,i.add(u),h=u,l=new De,l.position.set(0,.44,.14),i.add(l);let p=new R(new Ut(.18,0),a);if(p.position.set(0,.08,.03),p.castShadow=!0,l.add(p),s==="chicken"){let y=new R(new re(.05,.1,.14),me(14427686,.6));y.position.set(0,.24,.03),l.add(y)}let m=new R(s==="duck"?new re(.14,.05,.16):new gt(.05,.12,5),o);m.position.set(0,.06,.21),s==="chicken"&&(m.rotation.x=Math.PI/2),l.add(m);for(let y of[-1,1]){let f=new R(new re(.036,.036,.036),c);f.position.set(y*.1,.11,.16),l.add(f)}}else{let d=new R(new re(.48,.36,.68),a);if(d.position.y=.36,d.castShadow=!0,i.add(d),s==="sheep"){let y=me(16777215,.92,.02);[[0,.42,.05,.32],[-.18,.38,-.1,.24],[.18,.38,-.1,.24],[0,.4,-.24,.25],[0,.56,.35,.14]].forEach(([f,_,g,v])=>{let x=new R(new Ut(v,1),y);x.position.set(f,_,g),x.castShadow=!0,i.add(x)})}l=new De,l.position.set(0,.46,.28),i.add(l);let u=new R(new re(.35,.32,.34),s==="sheep"?me(3359061,.8):a);u.position.set(0,.04,.14),u.castShadow=!0,l.add(u);let p=new R(new re(.22,.14,.11),o);p.position.set(0,-.02,.32),l.add(p);for(let y of[-1,1]){let f=new R(new re(.12,.08,.1),a);if(f.position.set(y*.21,.14,.1),f.rotation.z=y*-.35,l.add(f),s==="cow"){let g=new R(new gt(.04,.14,5),me(16708551,.5));g.position.set(y*.13,.25,.14),g.rotation.z=y*-.35,l.add(g)}let _=new R(new re(.04,.04,.04),c);_.position.set(y*.1,.08,.31),l.add(_);for(let g of[-.2,.2]){let v=new R(new Ce(.052,.046,.22,6),a);v.position.set(y*.15,.11,g),i.add(v);let x=new R(new Ce(.05,.052,.05,6),o);x.position.set(y*.15,.025,g),i.add(x)}}let m=new R(new Ce(.025,.018,.22,5),o);m.position.set(0,.4,-.38),m.rotation.x=.55,i.add(m),h=m}return i.userData={animalId:s,headGroup:l,tail:h},i.scale.setScalar(t.scale*(e?.92:.56)),i}var ka=class{constructor(e,t,i,n={}){this.canvas=e,this.labelsContainer=t,this.store=i,this.callbacks=n,this.mode="island",this.clock=new Ia,this.elapsed=0,this.raycaster=new vs,this.pointer=new ge,this.plotMeshes=[],this.animalActors=[],this.flameParts=[],this.crystals=[],this.clouds=[],this.zoneLabels={},this.tentFurnMeshes={},this.activeFestival=nd(),this.festivalSkyLanterns=[],this.festivalPoints=null,this.festivalGroup=null,this.buildSelectedId=null,this.buildDragging=!1,this.buildDragLastValid=null,this.buildGroundPlane=new $t(new P(0,1,0),0),this.buildHighlightMesh=null,this._initRenderer(),this._initLighting(),this._buildIslandScene(),this._buildTentInteriorScene(),this._buildLabels(),this._bindEvents(),this.applySkyMode(this.store.skyMode),this._updateCameraPose(),this.syncFromState(),this._animate()}_initRenderer(){this.scene=new fa,this.scene.background=new Le(727340),this.scene.fog=new pa(13101307,36,98),this.camera=new kt(40,window.innerWidth/window.innerHeight,.2,220),this.renderer=new qs({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"});let e="ontouchstart"in window||navigator.maxTouchPoints>0;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.5:2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Il,this.renderer.toneMapping=Ul,this.renderer.toneMappingExposure=1.08,this._contextLost=!1,this.canvas.addEventListener("webglcontextlost",t=>{t.preventDefault(),this._contextLost=!0},!1),this.canvas.addEventListener("webglcontextrestored",()=>{this._contextLost=!1,this.applySkyMode(this.store.skyMode),this.syncFromState(),this._updateCameraPose(),this.renderer.render(this.scene,this.camera)},!1),this._fixedAzimuth=Math.PI/4,this._fixedPolar=Math.acos(.68/Math.hypot(.56,.68,.56)),this.camGestureMode="pan",this.controls=new Oa(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.09,this.controls.enablePan=!0,this.controls.zoomSpeed=.9,this.controls.addEventListener("change",()=>{this.mode!=="tent"&&this.controls&&(this.controls.target.x=xt.clamp(this.controls.target.x,-14,14),this.controls.target.z=xt.clamp(this.controls.target.z,-14,14))}),this._applyControlsMode(!1)}setCamGestureMode(e){return this.camGestureMode=e==="rotate"?"rotate":"pan",this.mode!=="tent"&&this._applyControlsMode(!1),this.camGestureMode}resetCampCamera(){this.mode!=="tent"&&this._updateCameraPose()}_applyControlsMode(e){if(this.controls)if(e)this.controls.enableRotate=!0,this.controls.minAzimuthAngle=-1/0,this.controls.maxAzimuthAngle=1/0,this.controls.minPolarAngle=Math.PI*.14,this.controls.maxPolarAngle=Math.PI*.65,this.controls.screenSpacePanning=!0,this.controls.panSpeed=.7,this.controls.rotateSpeed=.75,this.controls.mouseButtons={LEFT:Vt.ROTATE,MIDDLE:Vt.DOLLY,RIGHT:Vt.PAN},this.controls.touches={ONE:Qt.ROTATE,TWO:Qt.DOLLY_PAN};else{let t=this.camGestureMode==="rotate";this.controls.enableRotate=!0,this.controls.enablePan=!0,this.controls.minAzimuthAngle=-1/0,this.controls.maxAzimuthAngle=1/0,this.controls.minPolarAngle=0,this.controls.maxPolarAngle=Math.PI/2,this.controls.screenSpacePanning=!1,this.controls.panSpeed=1.05,this.controls.rotateSpeed=.78,this.controls.mouseButtons={LEFT:t?Vt.ROTATE:Vt.PAN,MIDDLE:Vt.DOLLY,RIGHT:t?Vt.PAN:Vt.ROTATE},this.controls.touches={ONE:t?Qt.ROTATE:Qt.PAN,TWO:t?Qt.DOLLY_PAN:Qt.DOLLY_ROTATE}}}_initLighting(){this.hemiLight=new Aa(6591981,727340,.94),this.scene.add(this.hemiLight),this.sunLight=new La(12244991,1.38),this.sunLight.position.set(12,22,12),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=65;let e=21;this.sunLight.shadow.camera.left=-e,this.sunLight.shadow.camera.right=e,this.sunLight.shadow.camera.top=e,this.sunLight.shadow.camera.bottom=-e,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.fireLight=new Pa(16747556,2.4,9),this.fireLight.position.set(3.4,1.2,-7.2),this.scene.add(this.fireLight);let t=new st,i=[];for(let n=0;n<180;n++)i.push((Math.random()-.5)*90,8+Math.random()*35,(Math.random()-.5)*90);t.setAttribute("position",new Ne(i,3)),this.stars=new Cn(t,new ln({color:14870768,size:.22,transparent:!0,opacity:.75})),this.scene.add(this.stars)}_updateFogRange(){if(!this.scene.fog||!this.camera)return;let e=this.camera.position.length();this.scene.fog.near=e+11,this.scene.fog.far=e+68}applySkyMode(e){let t=e==="day";this.scene.background.setHex(t?8702965:1714762),this.scene.fog.color.setHex(t?13101307:2373724),this._updateFogRange(),this.hemiLight.color.setHex(t?16776171:8038133),this.hemiLight.groundColor.setHex(t?8040602:1516864),this.hemiLight.intensity=t?1.12:.85,this.sunLight.color.setHex(t?16773316:12901631),this.sunLight.intensity=t?1.75:1.3,this.stars&&(this.stars.visible=!t)}_updateCameraPose(){let e=window.innerWidth||1280,t=window.innerHeight||800,i=e/t;if(this.camera.aspect=i,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.mode==="tent"){this.tentCtrl&&this.tentCtrl.resetCamera();return}let n=0,r=0,a=-.5,o=i<1?46:34;this.camera.position.set(n+o*.56,r+o*.68,a+o*.56),this.controls?(this.controls.target.set(n,r,a),this.controls.minDistance=16,this.controls.maxDistance=68,this.controls.update()):this.camera.lookAt(n,r,a),this._updateFogRange()}_buildIslandScene(){this.islandGroup=new De,this.scene.add(this.islandGroup);let e=q=>1+.11*Math.sin(q*2+.4)+.08*Math.cos(q*3-.9)+.05*Math.sin(q*5+1.2),t=16.5;this._islandScaleFn=e;let i=-2.1,n=t*e(i),r=Math.cos(i)*n,a=Math.sin(i)*n;this.airshipDockMeta={x:r,z:a,ang:i};let o=dn.find(q=>q.id==="airship");o&&(o.pos.set(r+Math.cos(i)*3.5,.2,a+Math.sin(i)*3.5),o.labelY=8.8);let c=r-Math.cos(i)*2.2+Math.sin(i)*3.1,l=a-Math.sin(i)*2.2-Math.cos(i)*3.1;this.merchantMeta={x:c,z:l};let h=dn.find(q=>q.id==="merchant");h&&h.pos.set(c,0,l);let d=[{x:1.2,z:-11,rx:2.3,rz:2.3},{x:4.1,z:-7.2,rx:2.4,rz:1.6},{x:-2.4,z:-1.8,rx:2.9,rz:2.4},{x:2.4,z:-1.8,rx:2.9,rz:2.4},{x:0,z:5.2,rx:8.4,rz:3.8},{x:c,z:l,rx:2.2,rz:2},{x:r,z:a,rx:2.6,rz:2.2},{x:-10.5,z:-4.5,rx:1.1,rz:1.1},{x:-10.5,z:1.5,rx:1.1,rz:1.1},{x:10.5,z:-3.2,rx:1.1,rz:1.1},{x:10.5,z:1.5,rx:1,rz:1},{x:7.8,z:11.4,rx:1.1,rz:1.1}],u=(q,ve,Re)=>{let ue=Re>.86?xt.clamp((1-Re)/.14,0,1):1;for(let xe of d){let Me=Math.hypot((q-xe.x)/xe.rx,(ve-xe.z)/xe.rz);Me<1.35&&(ue*=xt.clamp((Me-.85)/.5,0,1))}return ue},p=48,m=14,y=4,f=[],_=[],g=[],v=[],x=new Le(16777215),M=new Le(16187368),E=new Le(13823446),b=new Le(7049054),T=new Le(2972236),I=new Le,D=(q,ve,Re,ue)=>(f.push(q,ve,Re),_.push(q/32+.5,Re/32+.5),g.push(ue.r,ue.g,ue.b),f.length/3-1),V=(q,ve,Re=Math.hypot(q,ve)/t)=>{let ue=u(q,ve,Re);return(.24*Math.sin(q*.48+.5)*Math.cos(ve*.45-.3)+.14*Math.sin((q+ve)*.65)+.08*Math.cos((q-ve)*.9))*ue},L=D(0,0,0,x),U=[];for(let q=1;q<=m;q++){U.push(f.length/3);let ve=q/m;for(let Re=0;Re<p;Re++){let ue=Re/p*Math.PI*2,xe=t*ve*e(ue),Me=Math.cos(ue)*xe,ot=Math.sin(ue)*xe,it=V(Me,ot,ve);I.copy(x),it>.02?I.lerp(M,Math.min(1,it*2.5)):it<-.02&&I.lerp(E,Math.min(1,-it*3)),D(Me,it,ot,I)}}for(let q=0;q<p;q++){let ve=(q+1)%p;v.push(L,U[0]+ve,U[0]+q)}for(let q=0;q<m-1;q++){let ve=U[q],Re=U[q+1];for(let ue=0;ue<p;ue++){let xe=(ue+1)%p;v.push(ve+ue,ve+xe,Re+xe),v.push(ve+ue,Re+xe,Re+ue)}}let H=[];for(let q=0;q<=y;q++){H.push(f.length/3);let ve=q/y,Re=xt.lerp(1,.92,ve);for(let ue=0;ue<p;ue++){let xe=ue/p*Math.PI*2,Me=t*e(xe)*Re,ot=Math.cos(xe)*Me,it=Math.sin(xe)*Me,B=.16*Math.sin(xe*5+.7)+.1*Math.cos(xe*9-.4)+.06*Math.sin(xe*13+1.1),Ee=-.82*ve+B*ve;I.copy(x).lerp(b,ve),D(ot,Ee,it,I)}}for(let q=0;q<y;q++){let ve=H[q],Re=H[q+1];for(let ue=0;ue<p;ue++){let xe=(ue+1)%p;v.push(ve+ue,Re+xe,ve+xe),v.push(ve+ue,Re+ue,Re+xe)}}let X=new st;X.setAttribute("position",new Ne(f,3)),X.setAttribute("uv",new Ne(_,2)),X.setAttribute("color",new Ne(g,3)),X.setIndex(v),X.computeVertexNormals();let oe=new R(X,me(16777215,.88,.04,{map:Fe.grass,vertexColors:!0}));oe.receiveShadow=!0,this.islandGroup.add(oe);let $=[11187910,10135738,12635096],O=14,k=new gt(t+.1,O,48,12),G=k.attributes.position,Z=new Float32Array(G.count*3),_e=new P,w=new Le(6589538),A=new Le(10137764),F=new Le(12109524),ne=new Le(8294307),N=new Le;for(let q=0;q<G.count;q++){_e.fromBufferAttribute(G,q);let ve=Math.hypot(_e.x,_e.z),Re=1-xt.clamp((_e.y+O*.5)/O,0,1);if(ve>.15){let ue=Math.atan2(-_e.z,_e.x),xe=1+(e(ue)-1)*(.25+.75*Re),Me=Math.atan2(_e.z,_e.x),ot=1-Math.pow(Re,3)*.72,it=(Math.sin(Me*4+_e.y*.45)*.58+Math.cos(Me*7-_e.y*.6)*.28)*ot,B=Math.sin(_e.y*1.15+Me*2)*.32*Math.sin(Re*Math.PI),Ee=Math.max(.42,xe*((ve+it+B)/ve));_e.x*=Ee,_e.z*=Ee,G.setXYZ(q,_e.x,_e.y,_e.z)}Re>.88?N.copy(A).lerp(w,(Re-.88)/.12):Re>.5?N.copy(F).lerp(A,(Re-.5)/.38):N.copy(ne).lerp(F,Re/.5),Z[q*3]=N.r,Z[q*3+1]=N.g,Z[q*3+2]=N.b}k.setAttribute("color",new wt(Z,3)),k.computeVertexNormals();let ie=new R(k,me(16777215,.92,.04,{map:Fe.rock,vertexColors:!0,emissive:3885662,emissiveIntensity:.28}));ie.rotation.x=Math.PI,ie.position.y=-7.18,ie.castShadow=!0,ie.receiveShadow=!1,this.islandGroup.add(ie);for(let q=0;q<3;q++){let ve=q/3*Math.PI*2+.5,Re=new gt(1.25,3.6,12,4),ue=new R(Re,me($[(q+1)%3],.92,.04,{map:Fe.rock}));ue.rotation.x=Math.PI+(q%2===0?.08:-.08),ue.rotation.z=q%2===0?-.08:.08,ue.position.set(Math.cos(ve)*1.95,-12.6-q%2*.35,Math.sin(ve)*1.95),this.islandGroup.add(ue);let xe=new R(new gs(.46+q%2*.16,1),me($[q%3],.9,.04,{map:Fe.rock}));xe.scale.set(1.15,.85,1),xe.position.set(Math.cos(ve+.6)*(4.8+q%2*1.4),-12.8-q%3*.5,Math.sin(ve+.6)*(4.8+q%2*1.4)),this.islandGroup.add(xe)}let z=me(3003583,.22,.3,{emissive:3003583,emissiveIntensity:.85});for(let q=0;q<8;q++){let ve=q/8*Math.PI*2+.35,Re=new R(new Pt(.9,0),z);Re.scale.set(.62,1.7,.62);let ue=q%2===0?10.6:7.4,xe=q%2===0?-4.4:-7.6;Re.position.set(Math.cos(ve)*ue,xe,Math.sin(ve)*ue),Re.rotation.set(Math.sin(ve)*.45,ve,Math.cos(ve)*.45),this.islandGroup.add(Re),this.crystals.push(Re)}this.getGrassHeight=V,this.pasturePathStones=[],this.secondPasturePathStones=[],this.secondPasturePathGroup=null,this.swayingFlora=[];let W=me(5021279,.86,.02),J=me(6601332,.86,.02),ce=me(4164178,.9,.02),S=[16707722,16622767,16317180,14202110].map(q=>me(q,.68,.02)),ae=[],Y=[],te=(q,ve)=>{let Re=Math.atan2(ve,q),ue=Math.hypot(q,ve);if(ue<.8||ue>15*e(Re))return!1;for(let xe of d)if(Math.hypot((q-xe.x)/(xe.rx+.42),(ve-xe.z)/(xe.rz+.42))<1)return!1;for(let[xe,Me]of Y)if(Math.hypot(q-xe,ve-Me)<.98)return!1;for(let[xe,Me]of ae)if(Math.hypot(q-xe,ve-Me)<.68)return!1;return!0},ye=new gt(.068,.34,4);ye.translate(0,.16,0);let we=new Ut(.15,0),be=new Ut(.062,0);for(let q=0;q<750&&ae.length<96;q++){let ve=Math.sin(q*12.9898+1.7)*43758.5453%1,Re=Math.sin(q*78.233+3.1)*19283.13%1,ue=((ve+1)%1-.5)*32,xe=((Re+1)%1-.5)*32;if(!te(ue,xe))continue;ae.push([ue,xe]);let Me=new De,ot=V(ue,xe);Me.position.set(ue,ot-.025,xe);let it=.88+q%4*.16;Me.scale.setScalar(it);let B=new R(we,ce);B.scale.set(1.45,.34,1.35),B.position.y=.02,Me.add(B);let Ee=10+q%4;for(let He=0;He<Ee;He++){let ze=He/Ee*Math.PI*2+q*.37+He%2*.2,K=He%2===0,nt=new R(ye,He%3===0?J:W),et=K?.09:.035,lt=K?.52+He%3*.08:.18+He%3*.06;nt.position.set(Math.cos(ze)*et,0,Math.sin(ze)*et),nt.rotation.order="YXZ",nt.rotation.y=-ze,nt.rotation.x=lt;let ri=K?.68+He%3*.14:.92+He%3*.18;nt.scale.set(1+He%2*.25,ri,.72),Me.add(nt)}if(q%3===0){let He=S[q%S.length],ze=S[(q+2)%S.length],K=4+q%3;for(let nt=0;nt<K;nt++){let et=nt/K*Math.PI*2+q*.7,lt=.06+nt%2*.08,ri=.17+nt%3*.065,qt=new R(ye,W);qt.scale.set(.42,ri/.32,.42),qt.position.set(Math.cos(et)*lt,0,Math.sin(et)*lt),qt.rotation.z=Math.cos(et)*.12,qt.rotation.x=Math.sin(et)*.12;let St=new R(be,nt%3===0?ze:He),Tt=.75+nt%3*.22;St.scale.set(Tt*1.15,Tt*.62,Tt*1.15),St.position.set(Math.cos(et)*(lt+.015),ri,Math.sin(et)*(lt+.015)),Me.add(qt,St)}}this.islandGroup.add(Me),this.swayingFlora.push({group:Me,phase:ue*.45+xe*.35+q*.2,amp:.075+q%3*.02})}this.pineTrees=[],[[-10.5,-4.5,.95],[-10.5,1.5,.88],[10.5,-3.2,.88],[10.5,1.5,.72],[7.8,11.4,.84]].forEach(([q,ve,Re],ue)=>{let xe=this._makePineTree();xe.position.set(q,0,ve),xe.scale.setScalar(Re);let Me=new R(new Ce(1,1,2.8,8),new Ft({visible:!1}));Me.position.y=1.4,xe.add(Me),this.islandGroup.add(xe),this.pineTrees.push({id:`tree_${ue}`,label:`\u{1F332} \u677E\u6A39 #${ue+1}`,group:xe,hitMesh:Me,defaultPos:{x:q,z:ve,rot:0}})}),[[-4.8,-1.9,8.7,-.35],[3,-2.05,8.6,.3],[4.5,-2.35,7.6,.55]].forEach(([q,ve,Re,ue],xe)=>{let Me=new R(new Pt(.52,0),z);Me.scale.set(.62,1.7,.62),Me.position.set(q,ve,Re),Me.rotation.set(.35,ue,(xe%2===0?1:-1)*.25),this.islandGroup.add(Me),this.crystals.push(Me)});let Be=me(16775920,.95),Pe=me(14675196,.95);for(let q=0;q<22;q++){let ve=new De,Re=4+q%2;for(let Me=0;Me<Re;Me++){let ot=new R(new Ut(1.35+Me%3*.42,1),Me===0?Pe:Be);ot.position.set((Me-Re*.5)*1.15,Me%2*.32-(Me===0?.35:0),(Me*37%3-1)*.55),ot.scale.set(1.45,.62,1.15),ve.add(ot)}let ue=q/22*Math.PI*2,xe=15.2+q%4*5.2;ve.position.set(Math.cos(ue)*xe,-3.2-q%3*1.35,Math.sin(ue)*xe),ve.userData={angle:ue,dist:xe,speed:.015+q%3*.008},this.scene.add(ve),this.clouds.push(ve)}this.zoneHitMeshes=[],(this.pineTrees||[]).forEach(q=>{this._registerHit(q.hitMesh,null,{buildId:q.id})}),this._buildTentZone(),this._buildFarmZone(),this._buildCampfireZone(),this._buildAnimalZone(),this._buildMerchantZone(),this._buildAirshipDockZone(),this._buildDistantIslands(),this.applyCampLayout(),this._buildFestivalScenery()}_buildDistantIslands(){this.distantIslands=[],this.distantSpinners=[];let e=(V,L,U,H=3.2,X=3.8,oe=.5)=>{let $=new De,O=ee=>1+.13*Math.sin(ee*2+oe)+.09*Math.cos(ee*3-oe*1.4)+.05*Math.sin(ee*5+oe*.7),k=new Ce(H,H*1.05,.42,24,2),G=k.attributes.position,Z=new P;for(let ee=0;ee<G.count;ee++){if(Z.fromBufferAttribute(G,ee),Math.hypot(Z.x,Z.z)>.2){let S=O(Math.atan2(Z.z,Z.x));Z.x*=S,Z.z*=S}G.setXYZ(ee,Z.x,Z.y,Z.z)}k.computeVertexNormals();let _e=new R(k,me(V,.88,.04,{map:Fe.grass}));_e.position.y=-.2,$.add(_e);let w=new gt(H*.98,X,24,6),A=w.attributes.position,F=new Float32Array(A.count*3),ne=new P,N=new Le(L).lerp(new Le(11583183),.35),ie=new Le(L).lerp(new Le(8096670),.35),z=new Le;for(let ee=0;ee<A.count;ee++){ne.fromBufferAttribute(A,ee);let S=Math.atan2(ne.z,ne.x),ae=xt.clamp((ne.y+X*.5)/X,0,1),Y=1+Math.sin(S*4+ae*3.5+oe)*.09*(1-ae*.4),te=O(S);ne.x*=te*Y,ne.z*=te*Y,A.setXYZ(ee,ne.x,ne.y,ne.z),z.copy(ie).lerp(N,ae),F[ee*3]=z.r,F[ee*3+1]=z.g,F[ee*3+2]=z.b}w.setAttribute("color",new wt(F,3)),w.computeVertexNormals();let W=new R(w,me(16777215,.92,.04,{map:Fe.rock,vertexColors:!0,emissive:3885662,emissiveIntensity:.28}));W.rotation.x=Math.PI,W.position.y=-.38-X*.5,$.add(W);let J=me(U,.22,.25,{emissive:U,emissiveIntensity:1.05});for(let ee=0;ee<3;ee++){let S=ee/3*Math.PI*2+oe,ae=new R(new Pt(.32,0),J);ae.scale.set(.58,1.55,.58),ae.rotation.z=ee%2===0?.25:-.25,ae.position.set(Math.cos(S)*H*.65,-1.35-ee%2*.35,Math.sin(S)*H*.65),$.add(ae)}let ce=me(L,.92,.04,{map:Fe.rock});for(let ee=0;ee<3;ee++){let S=ee/3*Math.PI*2+oe+.9,ae=new R(new Ut(.28+ee%2*.12,0),ce);ae.scale.set(1.1,.75,.95),ae.position.set(Math.cos(S)*(H+.85),-.9-ee*.45,Math.sin(S)*(H+.85)),$.add(ae)}return $},t=e(3436620,4674921,3003583,3.2,3.8,.4),i=new R(new re(1.75,.12,1.45),me(9263922,.88,.04,{map:Fe.wood}));i.position.set(-.55,.06,-.25);let n=new R(new re(1.35,.88,1.05),me(10186051,.85,.04,{map:Fe.wood}));n.position.set(-.55,.52,-.25);let r=new R(new gt(1.12,.78,4),me(3359061,.82));r.rotation.y=Math.PI/4,r.position.set(-.55,1.32,-.25);let a=me(16707722,.2,.1,{emissive:16498468,emissiveIntensity:1.3}),o=new R(new re(.32,.3,.06),a);o.position.set(-.55,.56,.28),t.add(i,n,r,o);let c=this._makePineTree();c.scale.setScalar(.46),c.position.set(-1.65,0,.85);let l=this._makePineTree();l.scale.setScalar(.36),l.position.set(.35,0,-1.35),t.add(c,l);let h=new De;h.position.set(1.05,0,.55);let d=new R(new Pt(.34,0),me(3718648,.2,.25,{emissive:3003583,emissiveIntensity:1.35}));d.position.y=.82;let u=new R(new Ei(.56,.035,6,18),me(3003583,.2,.3,{emissive:3003583,emissiveIntensity:.9}));u.rotation.x=Math.PI/2,u.position.y=.82,h.add(d,u),this.distantSpinners.push({mesh:d,speed:.9});for(let V=0;V<5;V++){let L=V/5*Math.PI*2,U=new R(new re(.16,.48+V%2*.16,.16),me(6583435,.9));U.position.set(Math.cos(L)*.85,.24,Math.sin(L)*.85),U.rotation.y=-L,h.add(U)}t.add(h),t.position.set(6.2,2.2,-34),t.userData={baseY:2.2,phase:.3},this.islandGroup.add(t),this.distantIslands.push(t);let p=e(5781052,3879738,16347926,3.4,4.1,1.8),m=me(4674921,.88,.05),y=new R(new re(3.2,.18,1.9),m);y.position.set(0,.09,0);let f=new R(new re(2.6,.16,1.35),m);f.position.set(0,.26,0),p.add(y,f);let _=me(12131356,.6,.18),g=me(16498468,.28,.65,{emissive:14251782,emissiveIntensity:.65});for(let V of[-.95,.95]){let L=new R(new Ce(.34,.38,.26,8),m);L.position.set(V,.45,0);let U=new R(new Ce(.21,.26,2.25,10),_);U.position.set(V,1.55,0);let H=new R(new Pt(.28,0),g);H.position.set(V,2.82,0);let X=new R(new yt(.14,8,8),me(16707722,.2,.1,{emissive:16347926,emissiveIntensity:1.4}));X.position.set(V*.65,1.82,.22),p.add(L,U,H,X)}let v=new R(new re(2.55,.2,.38),_);v.position.set(0,2.15,0);let x=new R(new re(2.95,.22,.48),g);x.position.set(0,2.52,0);let M=new R(new Pt(.28,1),g);M.position.set(0,1.48,0),this.distantSpinners.push({mesh:M,speed:1.1}),p.add(v,x,M),p.position.set(11.8,0,-24),p.rotation.y=-.35,p.userData={baseY:0,phase:1.9},this.islandGroup.add(p),this.distantIslands.push(p);let E=e(3029838,2568255,11032055,3.6,4.5,3.1),b=me(4148320,.88,.08),T=me(12616956,.2,.2,{emissive:11032055,emissiveIntensity:1.3});for(let V=0;V<4;V++){let L=V/4*Math.PI*2+.35,U=Math.cos(L)*1.45,H=Math.sin(L)*1.45,X=1.7+V%2*.45,oe=new R(new Ce(.12,.28,X,4),b);oe.position.set(U,X*.5,H),oe.rotation.y=L+Math.PI/4,oe.rotation.z=V%2===0?.06:-.06;let $=new R(new re(.32,.1,.32),T);$.position.set(U,X*.58,H),$.rotation.y=L,E.add(oe,$)}let I=new R(new Ei(.75,.06,8,22),me(11032055,.2,.25,{emissive:12616956,emissiveIntensity:1.3}));I.position.set(0,1.15,0),this.distantSpinners.push({mesh:I,speed:.7}),E.add(I);let D=me(13358561,.95,0,{transparent:!0,opacity:.24,depthWrite:!1});for(let V=0;V<6;V++){let L=V/6*Math.PI*2,U=new R(new Ut(1.1,1),D);U.scale.set(1.85,.32,1.45),U.position.set(Math.cos(L)*2.25,.1+V%2*.22,Math.sin(L)*2.25),E.add(U)}E.position.set(13.5,2.6,-46),E.userData={baseY:2.6,phase:3.4},this.islandGroup.add(E),this.distantIslands.push(E)}_makePineTree(){let e=this.activeFestival?this.activeFestival.id:null,t=new De,i=new R(new Ce(.13,.24,.95,10),me(10115890,.9,.04,{map:Fe.bark}));i.position.y=.48,i.castShadow=!0,t.add(i);let n=new gs(1,2),r=n.attributes.position,a=new Float32Array(r.count*3),o=new P,c=new Le(e==="halloween"?3874130:e==="christmas"?1723702:2381888),l=new Le(e==="halloween"?12730636:e==="christmas"?3046741:5024121),h=new Le(15857145),d=new Le;for(let p=0;p<r.count;p++){o.fromBufferAttribute(r,p);let m=xt.clamp((o.y+1)*.5,0,1),y=1.15-m*.88,f=1+Math.sin(Math.atan2(o.z,o.x)*4+m*3)*.08;o.x*=y*f,o.z*=y*f,o.y=(o.y+.5)*1.35+.55,r.setXYZ(p,o.x,o.y,o.z),d.copy(c).lerp(l,m),e==="christmas"&&m>.68&&d.lerp(h,(m-.68)/.32*.72),a[p*3]=d.r,a[p*3+1]=d.g,a[p*3+2]=d.b}n.setAttribute("color",new wt(a,3)),n.computeVertexNormals();let u=new R(n,me(16777215,.86,.03,{map:Fe.foliage,vertexColors:!0}));if(u.castShadow=!0,u.receiveShadow=!0,Fp(u,1.032,1914152),t.add(u),e==="christmas"){let p=new zt({color:16638023,emissive:16096779,emissiveIntensity:.9,roughness:.25,metalness:.5}),m=new R(new Pt(.22,0),p);m.position.y=2.66,m.scale.set(1,1.2,.5),t.add(m);let y=[15680580,16498468,3718648,16020150];for(let f=0;f<8;f++){let _=.22+f/7*.56,g=f*2.35,v=(1.15-_*.88)*1.02,x=(_*2-.5)*1.35+.55,M=y[f%y.length],E=new R(new yt(.095,8,8),new zt({color:M,emissive:M,emissiveIntensity:.55,roughness:.22,metalness:.35}));E.position.set(Math.cos(g)*v,x,Math.sin(g)*v),t.add(E)}}else if(e==="lunar_new_year"){let p=new zt({color:14427686,emissive:15680580,emissiveIntensity:.7,roughness:.35});for(let m=0;m<4;m++){let y=.28+m%2*.22,f=m*(Math.PI*.5)+.4,_=(1.15-y*.88)*1.06,g=(y*2-.5)*1.35+.55,v=new R(new yt(.11,8,8),p);v.scale.set(1,1.25,1),v.position.set(Math.cos(f)*_,g,Math.sin(f)*_),t.add(v)}}return t}_buildFestivalScenery(){if(!this.activeFestival)return;let e=this.activeFestival.id,t=new De;this.festivalGroup=t,this.islandGroup.add(t);let i=this.airshipDockMeta||{x:-7.1,z:-12.1},n=[...this.getBuildLayoutOccupiedPads(),{x:i.x,z:i.z,rx:2.9,rz:2.5}],r=(a,o)=>{if(Math.hypot(a,o)>12.6)return!1;for(let c of n)if(Math.hypot((a-c.x)/c.rx,(o-c.z)/c.rz)<1)return!1;return!0};if(e==="christmas"){let o=new Float32Array(630),c=new Float32Array(210);for(let m=0;m<210;m++)o[m*3]=(Math.random()-.5)*32,o[m*3+1]=-2+Math.random()*18,o[m*3+2]=-18+Math.random()*30,c[m]=1.1+Math.random()*1.4;let l=new st;l.setAttribute("position",new wt(o,3));let h=new ln({color:16777215,size:.28,transparent:!0,opacity:.88,depthWrite:!1});this.festivalPoints=new Cn(l,h),this.festivalPoints.userData={mode:"fall",speeds:c,count:210},this.scene.add(this.festivalPoints);let d=(m,y,f,_=1)=>{if(!r(m,y))return;let g=new De,v=me(16317180,.85,.02),x=new R(new yt(.42,12,10),v);x.position.y=.36,x.castShadow=!0;let M=new R(new yt(.28,12,10),v);M.position.y=.88,M.castShadow=!0;let E=new R(new Ei(.24,.06,6,12),me(15680580,.7));E.rotation.x=Math.PI*.5,E.position.y=.66;let b=new R(new gt(.05,.22,6),me(16347926,.6));b.rotation.x=Math.PI*.5,b.position.set(0,.88,.31);let T=new R(new Ce(.28,.28,.04,12),me(1976635,.7));T.position.y=1.12;let I=new R(new Ce(.18,.2,.26,12),me(1976635,.7));I.position.y=1.26,g.add(x,M,E,b,T,I),g.position.set(m,.02,y),g.rotation.y=f,g.scale.setScalar(_),t.add(g)};d(-1.3,-1.4,.35,1),d(5.4,2.3,-.55,.92),[{x:-1.85,z:-1.85,s:.4,box:15680580,rib:16638023,r:.3},{x:-.78,z:-1.95,s:.32,box:2450411,rib:16317180,r:-.4},{x:-1.35,z:-5.8,s:.42,box:1096065,rib:16707722,r:.6},{x:-1.85,z:-5.5,s:.3,box:15680580,rib:16317180,r:-.2},{x:.4,z:-10.4,s:.44,box:2450411,rib:16638023,r:.45},{x:.95,z:-10.1,s:.32,box:16096779,rib:16777215,r:-.5}].forEach(m=>{if(!r(m.x,m.z))return;let y=new De,f=new R(new re(m.s,m.s*.85,m.s),me(m.box,.5,.1));f.position.y=m.s*.425,f.castShadow=!0;let _=new R(new re(m.s*1.05,m.s*.88,m.s*.18),me(m.rib,.35,.25));_.position.y=m.s*.425;let g=new R(new re(m.s*.18,m.s*.88,m.s*1.05),me(m.rib,.35,.25));g.position.y=m.s*.425,y.add(f,_,g),y.position.set(m.x,.02,m.z),y.rotation.y=m.r,t.add(y)});let p=(m,y)=>{if(!r(m,y))return;let f=new De,_=new R(new Ce(.06,.08,1.5,8),me(16777215,.5));_.position.y=.75,_.castShadow=!0;let g=new R(new Ce(.065,.065,.35,8),me(15680580,.5));g.position.y=.95;let v=new R(new Ce(.068,.068,.28,8),me(15680580,.5));v.position.y=.42;let x=new R(new yt(.17,10,8),new zt({color:16707722,emissive:16498468,emissiveIntensity:1,roughness:.25}));x.position.y=1.62,f.add(_,g,v,x),f.position.set(m,.02,y),t.add(f)};p(-8.4,-5.6),p(6.4,4.4),p(-4.2,10.6)}else if(e==="lunar_new_year"){let o=new Float32Array(420),c=new Float32Array(140);for(let m=0;m<140;m++)o[m*3]=(Math.random()-.5)*30,o[m*3+1]=-1+Math.random()*16,o[m*3+2]=-17+Math.random()*28,c[m]=.7+Math.random()*.9;let l=new st;l.setAttribute("position",new wt(o,3));let h=new ln({color:16498468,size:.25,transparent:!0,opacity:.85,depthWrite:!1});this.festivalPoints=new Cn(l,h),this.festivalPoints.userData={mode:"fall",speeds:c,count:140},this.scene.add(this.festivalPoints);let d=me(10033947,.75),u=new zt({color:14427686,emissive:15680580,emissiveIntensity:.85,roughness:.35}),p=me(16498468,.4,.4);[[-1.3,-1.6],[5.3,2.2],[-8.4,-5.6],[-4.2,10.6],[.4,-10.4]].forEach(([m,y])=>{if(!r(m,y))return;let f=new De,_=new R(new Ce(.06,.08,1.65,8),d);_.position.y=.825,_.castShadow=!0;let g=new R(new yt(.22,10,8),u);g.scale.set(1.05,1.25,1.05),g.position.y=1.75;let v=new R(new Ce(.14,.14,.06,8),p);v.position.y=2.02,f.add(_,g,v),f.position.set(m,.02,y),t.add(f)})}else if(e==="halloween"){let o=new Float32Array(330),c=new Float32Array(110);for(let p=0;p<110;p++)o[p*3]=(Math.random()-.5)*28,o[p*3+1]=-1+Math.random()*14,o[p*3+2]=-16+Math.random()*26,c[p]=.6+Math.random()*.8;let l=new st;l.setAttribute("position",new wt(o,3));let h=new ln({color:12616956,size:.26,transparent:!0,opacity:.82,depthWrite:!1});this.festivalPoints=new Cn(l,h),this.festivalPoints.userData={mode:"rise",speeds:c,count:110},this.scene.add(this.festivalPoints);let d=new zt({color:15357964,emissive:16347926,emissiveIntensity:.55,roughness:.55}),u=me(1467700,.85);[[-1.3,-1.6],[5.3,2.2],[-8.4,-5.6],[-1.4,-5.8],[-4.2,10.6],[.4,-10.4]].forEach(([p,m])=>{if(!r(p,m))return;let y=new De,f=new R(new yt(.32,10,8),d);f.scale.set(1.15,.82,1.15),f.position.y=.24,f.castShadow=!0;let _=new R(new Ce(.035,.055,.16,6),u);_.position.y=.5,y.add(f,_),y.position.set(p,.02,m),t.add(y)})}else if(e==="mid_autumn"){let a=new zt({color:16498468,emissive:16347926,emissiveIntensity:.95,roughness:.4});for(let l=0;l<12;l++){let h=new R(new Ce(.2,.14,.34,6),a);h.position.set((Math.random()-.5)*24,1+Math.random()*14,-14+Math.random()*22),h.userData={speed:.55+Math.random()*.5,phase:Math.random()*Math.PI*2,baseX:h.position.x},this.scene.add(h),this.festivalSkyLanterns.push(h)}let o=me(16317180,.85),c=new zt({color:16707722,emissive:16638023,emissiveIntensity:.8,roughness:.3});[[-1.3,-1.6],[5.3,2.2],[-4.2,10.6]].forEach(([l,h])=>{if(!r(l,h))return;let d=new De,u=new R(new yt(.24,10,8),o);u.position.y=.2;let p=new R(new yt(.16,10,8),o);p.position.set(0,.42,.08);let m=new R(new Ks?new Ce(.03,.04,.2,6):new Ce(.03,.04,.2,6),o);m.position.set(-.06,.6,.06);let y=m.clone();y.position.x=.06;let f=new R(new yt(.18,10,8),c);f.position.set(.36,.18,.1),d.add(u,p,m,y,f),d.position.set(l,.02,h),t.add(d)})}}_registerHit(e,t,i={}){e.userData={zoneId:t,...i},this.zoneHitMeshes.push(e)}_buildTentZone(){let e=sd((t,i)=>this._registerHit(t,i,{buildId:"tent"}));this.tentExtRoot=e.group,this.tentExteriors=e.levels,this.islandGroup.add(e.group)}_buildFarmZone(){let e=new De;e.position.set(-2.4,0,-1.8),e.rotation.y=0,this.farmGroup=e;let t=new R(new re(4.8,.14,3.8),me(10120002,.9,.04,{map:Fe.wood}));t.position.y=.04,t.receiveShadow=!0,e.add(t),this.plotMeshes=[];for(let f=0;f<12;f++){let _=f%4,g=Math.floor(f/4),v=(_-1.5)*1.1,x=(g-1)*1.1,M=new De;M.position.set(v,.12,x);let E=new R(new re(.95,.12,.95),me(7029800,.95,.02,{map:Fe.soil}));E.receiveShadow=!0,M.add(E);let b=new De;b.position.y=.08,M.add(b),this._registerHit(E,"farm",{plotIndex:f,buildId:"farm1"}),e.add(M),this.plotMeshes.push({slotGroup:M,soil:E,cropHolder:b,index:f})}this.greenhouseGroup=new De;let i=me(14870768,.36,.62,{map:Fe.metalBrushed}),n=new zt({color:11006928,transparent:!0,opacity:.18,roughness:.1,metalness:.15,depthWrite:!1,side:hn}),r=me(16710083,.2,.1,{emissive:16638023,emissiveIntensity:.9}),a=1.62,o=2.28,c=2.36,l=1.86;[-c,0,c].forEach(f=>{[-l,l].forEach(v=>{let x=new R(new re(.08,a-.1,.08),i);x.position.set(f,(a+.1)*.5,v),x.castShadow=!0,this.greenhouseGroup.add(x)});let _=Math.hypot(l,o-a),g=Math.atan2(o-a,l);[-1,1].forEach(v=>{let x=new R(new re(.06,.06,_),i);x.position.set(f,(a+o)*.5,v*l*.5),x.rotation.x=-v*g,this.greenhouseGroup.add(x)})});let h=new R(new re(c*2+.1,.08,.08),i);h.position.set(0,o,0),this.greenhouseGroup.add(h);let d=new R(new re(c*1.75,.04,.09),r);d.position.set(0,o-.06,0),this.greenhouseGroup.add(d),[-l,l].forEach(f=>{let _=new R(new re(c*2+.08,.07,.07),i);_.position.set(0,a,f),this.greenhouseGroup.add(_)}),[-c,c].forEach(f=>{let _=new R(new re(.07,.07,l*2),i);_.position.set(f,a,0),this.greenhouseGroup.add(_)});let u=Math.hypot(l,o-a),p=Math.atan2(o-a,l);[-1,1].forEach(f=>{let _=new R(new Kt(c*2,u),n);_.position.set(0,(a+o)*.5,f*l*.5),_.rotation.x=Math.PI/2-f*p,this.greenhouseGroup.add(_)}),[-c,c].forEach(f=>{let _=new R(new Kt(l*2,a-.12),n);_.position.set(f,(a+.12)*.5,0),_.rotation.y=Math.PI/2,this.greenhouseGroup.add(_)});let m=new R(new Kt(c*2,a-.12),n);m.position.set(0,(a+.12)*.5,-l),this.greenhouseGroup.add(m),this.greenhouseGroup.visible=!1,e.add(this.greenhouseGroup),this.islandGroup.add(e),this.secondFarmGroup=new De,this.secondFarmGroup.position.set(2.4,0,-1.8),this.secondFarmGroup.rotation.y=0;let y=new R(new re(4.8,.14,3.8),me(10120002,.9,.04,{map:Fe.wood}));y.position.y=.04,y.receiveShadow=!0,this.secondFarmGroup.add(y);for(let f=0;f<12;f++){let _=f%4,g=Math.floor(f/4),v=(_-1.5)*1.1,x=(g-1)*1.1,M=new De;M.position.set(v,.12,x);let E=new R(new re(.95,.12,.95),me(7029800,.95,.02,{map:Fe.soil}));E.receiveShadow=!0,M.add(E);let b=new De;b.position.y=.08,M.add(b),this._registerHit(E,"farm",{plotIndex:12+f,buildId:"farm2"}),this.secondFarmGroup.add(M),this.plotMeshes.push({slotGroup:M,soil:E,cropHolder:b,index:12+f})}this.secondGreenhouseGroup=this.greenhouseGroup.clone(),this.secondGreenhouseGroup.visible=!1,this.secondFarmGroup.add(this.secondGreenhouseGroup),this.secondFarmGroup.visible=!1,this.islandGroup.add(this.secondFarmGroup)}_buildCampfireZone(){let e=new De;e.position.set(3.4,0,-7.2),this.campfireGroup=e;for(let O=0;O<7;O++){let k=O/7*Math.PI*2,G=new R(new Ut(.2,0),me(9741240,.92,.05,{map:Fe.rock}));G.position.set(Math.cos(k)*.72,.13,Math.sin(k)*.72),G.castShadow=!0,e.add(G)}let t=me(7028257,.92,.04,{map:Fe.bark});for(let O=0;O<3;O++){let k=new R(new Ce(.085,.1,1.1,6),t),G=O/3*Math.PI;k.position.set(Math.cos(G)*.05,.13+O*.02,Math.sin(G)*.05),k.rotation.z=Math.PI/2-.14,k.rotation.y=G,k.castShadow=!0,e.add(k)}let i=new R(new Ce(.38,.44,.09,8),me(10033947,.8,0,{emissive:15680580,emissiveIntensity:1.15}));i.position.y=.07,e.add(i),this.flameParts=[];let n=new Ft({map:Fe.flame,transparent:!0,opacity:.92,blending:Dl,depthWrite:!1,side:hn});for(let O=0;O<3;O++){let k=new R(new Kt(.95,1.18),n);k.position.set(0,.58,0),k.rotation.y=O/3*Math.PI,e.add(k),this.flameParts.push(k)}let r=new R(new yt(.18,12,10),new Ft({color:16707722,transparent:!0,opacity:.72,blending:Dl,depthWrite:!1}));r.scale.set(.85,1.45,.85),r.position.y=.38,e.add(r),this.flameParts.push(r),this.flameSparks=[];for(let O=0;O<4;O++){let k=new R(new Pt(.045,0),me(16707722,.2,0,{emissive:16498468,emissiveIntensity:1.8}));k.position.set((O-1.5)*.1,.6+O*.25,(O%2-.5)*.14),k.userData={baseX:k.position.x,baseZ:k.position.z,phase:O*1.6},e.add(k),this.flameSparks.push(k)}this.kitchenGroup=new De,this.kitchenGroup.position.set(1.48,0,-.18);let a=me(14410990,.34,.72,{map:Fe.metalBrushed}),o=me(4674921,.42,.65,{map:Fe.metalBrushed}),c=me(5205842,.72,.12,{map:Fe.enamelCoat}),l=me(14074789,.74,.08,{map:Fe.enamelCoat}),h=me(16777215,.68,.04,{map:Fe.bambooTop}),d=me(16777215,.62,.45,{map:Fe.castIron}),u=me(1976635,.92,.02);[[-.62,-.34],[.62,-.34],[-.62,.34],[.62,.34]].forEach(([O,k])=>{let G=new R(new Ce(.028,.028,.72,8),a);G.position.set(O,.36,k),G.castShadow=!0,this.kitchenGroup.add(G);let Z=new R(new Ce(.04,.044,.05,8),u);Z.position.set(O,.025,k),this.kitchenGroup.add(Z)}),[-.62,.62].forEach(O=>{let k=new R(new re(.026,.026,.76),o);k.position.set(O,.36,0),k.rotation.x=.62,this.kitchenGroup.add(k);let G=new R(new re(.026,.026,.76),o);G.position.set(O,.36,0),G.rotation.x=-.62,this.kitchenGroup.add(G)});let m=new R(new re(.64,.44,.62),c);m.position.set(-.28,.42,0),m.castShadow=!0,this.kitchenGroup.add(m);let y=new R(new re(.54,.34,.03),l);y.position.set(-.28,.42,.315),this.kitchenGroup.add(y);let f=new R(new re(.16,.03,.03),u);f.position.set(-.28,.5,.335),this.kitchenGroup.add(f);let _=new R(new re(.52,.035,.58),o);_.position.set(.34,.24,0),this.kitchenGroup.add(_);let g=new R(new re(.76,.06,.76),h);g.position.set(-.31,.73,0),g.castShadow=!0,g.receiveShadow=!0,this.kitchenGroup.add(g);let v=new R(new re(.66,.08,.74),a);v.position.set(.36,.74,0),v.castShadow=!0,this.kitchenGroup.add(v);let x=new R(new re(.42,.025,.34),me(16109737,.72,.03,{map:Fe.bambooTop}));x.position.set(-.32,.77,.06),this.kitchenGroup.add(x),[.2,.52].forEach(O=>{let k=new R(new Ei(.085,.016,6,14),me(3718648,.2,.1,{emissive:16347926,emissiveIntensity:.9}));k.rotation.x=Math.PI/2,k.position.set(O,.785,.02),this.kitchenGroup.add(k);let G=new R(new Ei(.125,.014,6,8),d);G.rotation.x=Math.PI/2,G.position.set(O,.805,.02),this.kitchenGroup.add(G);let Z=new R(new Ce(.028,.028,.03,10),me(14251782,.35,.5));Z.rotation.x=Math.PI/2,Z.position.set(O,.74,.38),this.kitchenGroup.add(Z)});let M=new R(new re(.66,.24,.025),c);M.position.set(.36,.89,-.35),this.kitchenGroup.add(M),[-.32,.32].forEach(O=>{let k=new R(new re(.025,.24,.52),c);k.position.set(.36+O,.89,-.09),this.kitchenGroup.add(k)});let E=new R(new Ce(.145,.13,.16,12),d);E.position.set(.2,.89,.02),E.castShadow=!0,this.kitchenGroup.add(E);let b=new R(new Ce(.15,.15,.025,12),d);b.position.set(.2,.98,.02),this.kitchenGroup.add(b);let T=new R(new yt(.026,8,8),me(16498468,.28,.7));T.position.set(.2,1.01,.02),this.kitchenGroup.add(T);let I=new R(new Ce(.13,.11,.05,12),d);I.position.set(.52,.835,.02),this.kitchenGroup.add(I);let D=new R(new re(.03,.025,.22),h);D.position.set(.52,.845,.22),this.kitchenGroup.add(D);let V=new R(new Ce(.02,.02,.82,8),a);V.position.set(-.62,1.14,-.32),this.kitchenGroup.add(V);let L=new R(new Ce(.02,.02,.82,8),a);L.position.set(.02,1.14,-.32),this.kitchenGroup.add(L);let U=new R(new Ce(.016,.016,.72,8),a);U.rotation.z=Math.PI/2,U.position.set(-.3,1.52,-.32),this.kitchenGroup.add(U),[-.44,-.28].forEach((O,k)=>{let G=new R(new Ce(.008,.008,.2,6),a);G.position.set(O,1.4,-.32),this.kitchenGroup.add(G);let Z=k===0?new R(new yt(.032,8,6),a):new R(new re(.055,.07,.012),a);Z.position.set(O,1.29,-.32),this.kitchenGroup.add(Z)});let H=new R(new gt(.08,.06,8),c);H.position.set(-.08,1.43,-.32),this.kitchenGroup.add(H);let X=new R(new Ce(.048,.042,.1,8),me(16707722,.2,.1,{emissive:16498468,emissiveIntensity:1.4}));X.position.set(-.08,1.36,-.32),this.kitchenGroup.add(X);let oe=new R(new re(1.5,1.5,.9),new Ft({visible:!1}));oe.position.set(0,.75,0),this.kitchenGroup.add(oe),this.kitchenGroup.visible=!1,e.add(this.kitchenGroup);let $=new R(new Ce(1.4,1.4,1.2,10),new Ft({visible:!1}));$.position.y=.6,e.add($),this._registerHit($,"campfire",{buildId:"campfire"}),this._registerHit(oe,"campfire",{buildId:"campfire"}),this.islandGroup.add(e)}_buildAnimalZone(){let e=new De;e.position.set(-4.4,0,6.2),e.rotation.y=0,this.firstPastureGroup=e;let t=new R(new re(4,.08,3.5),me(12121030,.9,.03,{map:Fe.grass}));t.position.y=.04,t.receiveShadow=!0,e.add(t),this.pastureMesh=t,this.pastureFenceGroup=new De,e.add(this.pastureFenceGroup);let i=new R(new Ei(.6,.16,6,12),me(14464092,.92));i.rotation.x=Math.PI/2,i.position.set(-1.05,.18,-.85),e.add(i);let n=me(15381256,.92,.02);this.hayStarter=new R(new Ce(.24,.28,.24,8),n),this.hayStarter.position.set(1.48,.2,-1.25),this.hayStarter.castShadow=!0,e.add(this.hayStarter),this.pastureUpgradeGroup=new De;let r=me(9263922,.88,.04,{map:Fe.wood}),a=me(12745544,.85,.04,{map:Fe.wood});this.pastureShelterGroup=new De,[[-.72,-.62],[.72,-.62],[-.72,.62],[.72,.62]].forEach(([X,oe])=>{let $=new R(new re(.1,1.35,.1),r);$.position.set(X,.72,oe),$.castShadow=!0,this.pastureShelterGroup.add($)});let o=new R(new re(1.75,.1,1.55),a);o.position.set(0,1.42,0),o.rotation.z=-.14,o.castShadow=!0,this.pastureShelterGroup.add(o),[[-.22,.26,-.05,0],[.2,.26,-.07,.3],[-.01,.56,-.06,-.2]].forEach(([X,oe,$,O])=>{let k=new R(new Ce(.22,.22,.38,10),n);k.rotation.z=Math.PI/2,k.rotation.y=O,k.position.set(X,oe,$),k.castShadow=!0,this.pastureShelterGroup.add(k)}),this.pastureUpgradeGroup.add(this.pastureShelterGroup),this.pastureTroughGroup=new De;let c=new R(new re(.85,.22,.38),r);c.position.set(0,.19,0),c.castShadow=!0;let l=new R(new re(.74,.06,.28),new Ft({color:5557494}));l.position.set(0,.28,0),this.pastureTroughGroup.add(c,l),this.pastureUpgradeGroup.add(this.pastureTroughGroup);let h=new R(new Ce(.035,.04,1.15,6),r);h.position.set(-1.68,.65,-1.35);let d=new R(new re(.75,.05,.05),r);d.position.set(-1.35,1.2,-1.1),d.rotation.y=-.4;let u=new R(new gt(.18,.18,8),me(14251782,.4,.4));u.position.set(-1.05,1.1,-.85);let p=new R(new yt(.08,8,8),me(16638023,.2,.1,{emissive:16498468,emissiveIntensity:1.6}));p.position.set(-1.05,1,-.85),this.pastureUpgradeGroup.add(h,d,u,p),this.pastureUpgradeGroup.visible=!1,e.add(this.pastureUpgradeGroup),this.pastureNurseryGroup=new De;let m=me(14251782,.65,.2),y=new Ta({color:16708551,transparent:!0,opacity:.34,roughness:.15,metalness:.05}),f=[-1.05,-.85];[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]].forEach(([X,oe])=>{let $=new R(new re(.07,1.38,.07),m);$.position.set(f[0]+X,.72,f[1]+oe),$.castShadow=!0,this.pastureNurseryGroup.add($)});let _=new R(new gt(1.08,.48,4),y);_.position.set(f[0],1.62,f[1]),_.rotation.y=Math.PI/4,this.pastureNurseryGroup.add(_);let g=new R(new Pt(.14,0),me(16096779,.2,.3,{emissive:16498468,emissiveIntensity:1.4}));g.position.set(f[0],1.88,f[1]),this.pastureNurseryGroup.add(g),this.pastureFeederGroup=new De;let v=new R(new re(.76,.24,.42),r);v.position.set(0,.16,0),v.castShadow=!0;let x=new R(new re(.64,.08,.3),me(16436245,.85));x.position.set(0,.28,0);let M=new R(new Ce(.16,.22,.46,8),me(14251782,.7,.15));M.position.set(-.22,.48,0),M.castShadow=!0,this.pastureFeederGroup.add(v,x,M),this.pastureNurseryGroup.add(this.pastureFeederGroup),this.pastureNurseryGroup.visible=!1,e.add(this.pastureNurseryGroup),this.eggsGroup=new De,this.eggsGroup.position.set(-1.05,.2,-.85),e.add(this.eggsGroup),this.animalsGroup=new De,e.add(this.animalsGroup),this._pastureTier=-1,this._applyPastureTier(0),this._registerHit(t,"animals",{buildId:"pasture1"}),this.islandGroup.add(e),this.secondPastureGroup=new De,this.secondPastureGroup.position.set(.4,0,6.2),this.secondPastureGroup.rotation.y=0;let E=new R(new re(4.8,.08,4.2),me(12121030,.9,.03,{map:Fe.grass}));E.position.y=.04,E.receiveShadow=!0,this.secondPastureGroup.add(E),this.secondPastureMesh=E,this.secondPastureFenceGroup=new De,this.secondPastureGroup.add(this.secondPastureFenceGroup);let b=i.clone();b.position.set(-1.05,.18,-.85),this.secondPastureGroup.add(b),this.spHayStarter=this.hayStarter.clone(),this.secondPastureGroup.add(this.spHayStarter);let T=me(12093013,.88,.04,{map:Fe.wood});this.secondPastureUpgradeGroup=new De,this.spShelter=this.pastureShelterGroup.clone(),this.spTrough=this.pastureTroughGroup.clone();let I=h.clone(),D=d.clone(),V=u.clone(),L=p.clone();this.secondPastureUpgradeGroup.add(this.spShelter,this.spTrough,I,D,V,L),this.secondPastureUpgradeGroup.visible=!1,this.secondPastureGroup.add(this.secondPastureUpgradeGroup),this.secondPastureNurseryGroup=new De,[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]].forEach(([X,oe])=>{let $=new R(new re(.07,1.38,.07),m);$.position.set(f[0]+X,.72,f[1]+oe),$.castShadow=!0,this.secondPastureNurseryGroup.add($)});let U=_.clone(),H=g.clone();this.spFeederGroup=this.pastureFeederGroup.clone(),this.secondPastureNurseryGroup.add(U,H,this.spFeederGroup),this.secondPastureNurseryGroup.visible=!1,this.secondPastureGroup.add(this.secondPastureNurseryGroup),this.secondPastureEggsGroup=new De,this.secondPastureEggsGroup.position.set(-1.05,.2,-.85),this.secondPastureGroup.add(this.secondPastureEggsGroup),this.secondPastureAnimalsGroup=new De,this.secondPastureGroup.add(this.secondPastureAnimalsGroup),this._secondPastureTier=-1,this._applySecondPastureTier(0),this._registerHit(E,"animals",{buildId:"pasture2"}),this.secondPastureGroup.visible=!1,this.islandGroup.add(this.secondPastureGroup)}_applySecondPastureTier(e){if(this._secondPastureTier===e)return;this._secondPastureTier=e;let t=[{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][e]||{w:4.8,d:4.2},i=t.w*.5,n=t.d*.5;for(this.secondPastureMesh.scale.set(t.w/4.8,1,t.d/4.2),this.secondPastureBounds={minX:-(i-.38),maxX:i-.38,minZ:-(n-.38),maxZ:n-.38};this.secondPastureFenceGroup.children.length;)this.secondPastureFenceGroup.remove(this.secondPastureFenceGroup.children[0]);let r=me(12093013,.88,.04,{map:Fe.wood}),a=(l,h,d,u,p,m)=>{let y=new R(new re(l,h,d),r);y.position.set(u,p,m),y.castShadow=!0,this.secondPastureFenceGroup.add(y)},o=Math.max(.8,(t.w-1.2)*.5);a(o,.11,.1,-(i-o*.5),.48,-n),a(o,.11,.1,i-o*.5,.48,-n),a(t.w,.11,.1,0,.48,n),a(.1,.11,t.d,-i,.48,0),a(.1,.11,t.d,i,.48,0);let c=e===2?8:e===1?7:5;for(let l=0;l<c;l++){let h=-i+l/(c-1)*t.w;a(.14,.72,.14,h,.36,-n),a(.14,.72,.14,h,.36,n)}if(this.spHayStarter.position.set(i-.52,.2,-(n-.5)),this.spShelter.position.set(i-.95,0,-(n-.92)),this.spTrough.position.set(i-.55,0,n-.5),this.spFeederGroup.position.set(-(i-.78),0,n-.54),this.secondPastureDefaultPos={x:0+i,z:5.2},this.store?.camp?.campLayout?.pasture2||this.secondPastureGroup.position.set(0+i,0,5.2),this.secondPasturePathStones&&this.secondPasturePathStones.length>=2){let l=this.secondPastureGroup.position.x,h=this.secondPastureGroup.position.z;[[l,h-(n+1.35)],[l,h-(n+.56)]].forEach(([u,p],m)=>{let y=this.secondPasturePathStones[m],f=this.getGrassHeight?this.getGrassHeight(u,p):0;y.position.set(u,f+.03,p)})}}_applyPastureTier(e){if(this._pastureTier===e)return;this._pastureTier=e;let t=[{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][e]||{w:4.8,d:4.2},i=t.w*.5,n=t.d*.5;if(this.firstPastureDefaultPos={x:0-i,z:5.2},this.firstPastureGroup&&!this.store?.camp?.campLayout?.pasture1){this.firstPastureGroup.position.set(0-i,0,5.2);let l=dn.find(h=>h.id==="animals");l&&l.pos.set(0-i,0,5.2)}for(this.pastureMesh.scale.set(t.w/4,1,t.d/3.5),this.pastureBounds={minX:-(i-.38),maxX:i-.38,minZ:-(n-.38),maxZ:n-.38};this.pastureFenceGroup.children.length;)this.pastureFenceGroup.remove(this.pastureFenceGroup.children[0]);let r=me(12093013,.88,.04,{map:Fe.wood}),a=(l,h,d,u,p,m)=>{let y=new R(new re(l,h,d),r);y.position.set(u,p,m),y.castShadow=!0,this.pastureFenceGroup.add(y)},o=Math.max(.8,(t.w-1.2)*.5);a(o,.11,.1,-(i-o*.5),.48,-n),a(o,.11,.1,i-o*.5,.48,-n),a(t.w,.11,.1,0,.48,n),a(.1,.11,t.d,-i,.48,0),a(.1,.11,t.d,i,.48,0);let c=e===2?8:e===1?7:5;for(let l=0;l<c;l++){let h=-i+l/(c-1)*t.w;a(.14,.72,.14,h,.36,-n),a(.14,.72,.14,h,.36,n)}if(this.hayStarter.position.set(i-.52,.2,-(n-.5)),this.pastureShelterGroup.position.set(i-.95,0,-(n-.92)),this.pastureTroughGroup.position.set(i-.55,0,n-.5),this.pastureFeederGroup&&this.pastureFeederGroup.position.set(-(i-.78),0,n-.54),this.pasturePathStones&&this.pasturePathStones.length>=2){let l=0-i,h=5.2;[[l,h-(n+1.35)],[l,h-(n+.56)]].forEach(([u,p],m)=>{let y=this.pasturePathStones[m],f=this.getGrassHeight?this.getGrassHeight(u,p):0;y.position.set(u,f+.03,p)})}}_buildMerchantZone(){let e=this.merchantMeta||{x:-9.8,z:-10.5},t=new De;t.position.set(e.x,0,e.z),t.rotation.y=.45,this.merchantGroup=t;let i=me(14066802,.86,.05,{map:Fe.wood}),n=me(9263922,.88,.05,{map:Fe.wood}),r=new R(new re(2.7,.22,2.8),i);r.position.set(0,.1,.2),r.receiveShadow=!0,t.add(r);for(let[p,m]of[[-1.2,-1],[1.2,-1],[-1.2,1.4],[1.2,1.4]]){let y=new R(new Ce(.1,.12,.55,7),n);y.position.set(p,.28,m),y.castShadow=!0,t.add(y)}let a=new R(new re(2.05,.78,.85),n);a.position.set(0,.52,-.35),a.castShadow=!0,t.add(a);let o=new R(new re(2.15,.1,.96),i);o.position.set(0,.92,-.35),o.castShadow=!0,t.add(o);let c=new R(new re(2.35,.14,1.3),me(16777215,.74,.04,{map:Fe.awning}));c.position.set(0,1.88,-.25),c.rotation.x=.2,c.castShadow=!0,t.add(c);for(let p of[-.95,.95]){let m=new R(new Ce(.055,.06,1.78,6),n);m.position.set(p,1,-.7),m.castShadow=!0,t.add(m)}let l=new R(new Pt(.16,0),me(16638023,.2,.1,{emissive:16096779,emissiveIntensity:1.4}));l.position.set(-.75,1.56,.22),t.add(l);let h=new R(new re(.54,.44,.54),i);h.position.set(-.62,1.18,-.35),h.castShadow=!0,t.add(h),[15680580,16498468,2278750].forEach((p,m)=>{let y=new R(new Ut(.13,0),me(p,.55));y.position.set(.25+m*.28,1.08,-.32+m%2*.14),t.add(y)});let u=new R(new re(.76,.36,.06),i);u.position.set(.95,1.45,-.15),u.rotation.y=.25,t.add(u),this._registerHit(a,"merchant",{buildId:"merchant"}),this._registerHit(o,"merchant",{buildId:"merchant"}),this._registerHit(c,"merchant",{buildId:"merchant"}),this._registerHit(r,"merchant",{buildId:"merchant"}),this.islandGroup.add(t)}_buildAirshipDockZone(){let e=this.airshipDockMeta||{x:-9.24,z:-15.81,ang:-2.1},t=new De;t.position.set(e.x,0,e.z),t.rotation.y=-e.ang;let i=me(14066802,.86,.05,{map:Fe.wood}),n=me(9263922,.88,.05,{map:Fe.wood}),r=new R(new re(5.2,.26,2.5),i);r.position.set(.8,.14,0),r.receiveShadow=!0,r.castShadow=!0,t.add(r);for(let[U,H]of[[-1.3,-1],[1.1,-1],[3.1,-1],[-1.3,1],[1.1,1],[3.1,1]]){let X=new R(new Ce(.11,.13,.95,7),n);X.position.set(U,.42,H),X.castShadow=!0,t.add(X)}for(let U of[-1.1,1.1]){let H=new R(new re(4.6,.09,.09),n);H.position.set(.9,.86,U),t.add(H)}for(let U of[-.95,.95]){let H=new R(new Ce(.14,.16,.7,8),n);H.position.set(3.05,.56,U),t.add(H)}let a=new R(new Ce(.06,.07,2,6),n);a.position.set(-1.1,1.12,-1),t.add(a);let o=new R(new Pt(.24,0),me(3718648,.2,.1,{emissive:959977,emissiveIntensity:1.6}));o.position.set(-1.1,2.18,-1),t.add(o);let c=new R(new re(2.8,.16,1.35),i);c.position.set(4.55,.34,0),c.rotation.z=.08,c.castShadow=!0,t.add(c);let l=me(14870768,.8,.05);for(let U of[-.95,.95]){let H=new R(new Ce(.035,.035,3.2,5),l);H.rotation.z=Math.PI/2-.14,H.position.set(4.65,.82,U*.86),t.add(H)}let h=new De;h.position.set(7.6,5.1,0),h.rotation.y=Math.PI/2-.18,h.scale.setScalar(4.7);let d=new yt(.92,24,16);d.scale(1.65,.78,.92);let u=new R(d,me(16708551,.6,.06));u.castShadow=!0,h.add(u);let p=me(14251782,.42,.42),m=new R(new yt(.14,12,10),p);m.scale.set(.7,1,1),m.position.set(1.48,0,0),h.add(m),[-.52,.52].forEach(U=>{let H=new R(new Ei(.7,.06,10,24),p);H.rotation.y=Math.PI/2,H.scale.set(.92,.78,1),H.position.set(U,0,0),h.add(H)});let y=me(889992,.56,.12);[-1,1].forEach(U=>{let H=new R(new re(.68,.08,.64),y);H.position.set(-.7,0,U*.88),H.rotation.x=U*.18,h.add(H);let X=new R(new re(.08,.09,.65),p);X.position.set(-.38,0,U*.88),X.rotation.x=U*.18,h.add(X)});let f=me(7877903,.8,.06),_=me(9584654,.72,.1),g=new R(new re(1.45,.44,.7),f);g.position.set(0,-1,0),g.castShadow=!0,h.add(g);let v=new R(new re(1.5,.07,.76),_);v.position.set(0,-.77,0),h.add(v);let x=new R(new re(1.36,.07,.58),_);x.position.set(0,-1.23,0),h.add(x);let M=me(16707722,.2,.2,{emissive:16498468,emissiveIntensity:.9}),E=new R(new re(.04,.16,.44),M);E.position.set(.73,-.95,0),h.add(E),[-.42,0,.42].forEach(U=>{[-1,1].forEach(H=>{let X=new R(new re(.2,.14,.03),M);X.position.set(U,-.96,H*.355),h.add(X)})});let b=me(13358561,.45,.2);[[-.44,-.28],[.44,-.28],[-.44,.28],[.44,.28]].forEach(([U,H])=>{let X=new R(new Ce(.028,.028,.84,8),b);X.position.set(U,-.54,H),h.add(X)});let T=new R(new Ce(.11,.14,.12,10),p);T.rotation.z=Math.PI/2,T.position.set(.76,-.92,0),h.add(T);let I=new R(new yt(.12,10,10),me(16710083,.2,.1,{emissive:16498468,emissiveIntensity:2}));I.position.set(.84,-.92,0),h.add(I);let D=new De;D.position.set(-.82,-.96,0);let V=me(16498468,.3,.6),L=new R(new yt(.08,8,8),p);D.add(L,new R(new re(.04,.74,.11),V),new R(new re(.04,.11,.74),V)),h.add(D),t.add(h),this.airshipMesh=h,this.airshipBaseY=5.1,this.airshipProp=D,this.airshipProps=null,t.traverse(U=>{U.isMesh&&this._registerHit(U,"airship")}),this.islandGroup.add(t)}_buildTentInteriorScene(){this.tentCtrl=rd({scene:this.scene,camera:this.camera,controls:this.controls,canvas:this.canvas,store:this.store,onOpenChest:()=>this.callbacks.onTentObjectClick&&this.callbacks.onTentObjectClick("chest"),onExit:()=>this.setMode("island")}),this.tentGroup=this.tentCtrl.tentGroup,this.tentFurnMeshes={},this.tentHitMeshes=[]}_buildLabels(){this.labelsContainer.innerHTML="",this.zoneLabels={},dn.forEach(e=>{let t=document.createElement("button");t.type="button",t.className="world-label",t.textContent=e.label,t.addEventListener("click",i=>{i.stopPropagation(),this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(e.id)}),this.labelsContainer.appendChild(t),this.zoneLabels[e.id]=t})}setMode(e){this.mode=e;let t=e==="tent";this.islandGroup.visible=!t,this.clouds.forEach(i=>i.visible=!t),this.labelsContainer.style.display=t?"none":"block",this.tentCtrl&&this.tentCtrl.setActive(t),t||(this._applyControlsMode(!1),this._updateCameraPose())}syncFromState(){let e=this.store.camp,t=Date.now(),i=this.store.getTentLevel?this.store.getTentLevel():1;if(this.tentExteriors&&[1,2,3,4].forEach(T=>{this.tentExteriors[T]&&(this.tentExteriors[T].visible=T===i)}),this.tentCtrl&&(this.tentCtrl.syncFromState(),this.tentCtrl.applyLevel(i)),this.zoneLabels&&this.zoneLabels.tent){let T={1:"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1",2:"\u26FA Lv.2 \u96D9\u5C64\u5927\u5E33\u7BF7",3:"\u{1FAB5} Lv.3 \u539F\u6728\u5C0F\u5C4B",4:"\u{1F3F0} Lv.4 \u77F3\u780C\u5B85\u90B8"},I=this.store.getTentAccumulatedIncome?this.store.getTentAccumulatedIncome(t):{coins:0},D=T[i]||"\u26FA \u5E33\u7BF7\u5132\u7269\u7BB1";this.zoneLabels.tent.textContent=I.coins>0?`${D} (\u{1F4B0}+${I.coins})`:D}this.kitchenGroup&&(this.kitchenGroup.visible=this.store.hasUpgrade("kitchen")),this.greenhouseGroup&&(this.greenhouseGroup.visible=this.store.hasGreenhouse()),this.secondFarmGroup&&(this.secondFarmGroup.visible=this.store.hasSecondFarm()),this.secondGreenhouseGroup&&(this.secondGreenhouseGroup.visible=this.store.hasGreenhouse2()),Object.entries(this.tentFurnMeshes).forEach(([T,I])=>{I&&(I.visible=e.placedFurniture.includes(T))}),this.plotMeshes.forEach(T=>{if(T.index>=12&&!this.store.hasSecondFarm())return;let I=this.store.isPlotUnlocked(T.index),D=e.plots[T.index];if(T.soil.material.color.setHex(I?D.watered?4927260:7029800:4937059),Ms(T.cropHolder),!I){let O=new R(new re(.1,.34,.1),me(6583435));O.position.y=.17,T.cropHolder.add(O);return}if(!D||!D.cropId)return;let V=Lt[D.cropId],L=this.store.getPlotProgress(D,t),U=new De,H=me(V.leafColor,.8,.03,{map:Fe.foliage}),X=me(V.leafColor,.85,.02,{map:Fe.foliage}),oe=me(V.color,.52,.06),$=new R(new Ce(.035,.05,.32,5),X);$.position.y=.16,U.add($);for(let O=0;O<4;O++){let k=O/4*Math.PI*2,G=new R(new gt(.14,.36,5),H);G.position.set(Math.cos(k)*.15,.15,Math.sin(k)*.15),G.rotation.z=Math.cos(k)*.55,G.rotation.x=Math.sin(k)*.55,U.add(G)}for(let O=0;O<3;O++){let k=O/3*Math.PI*2+.5,G=new R(new gt(.1,.26,5),H);G.position.set(Math.cos(k)*.09,.27,Math.sin(k)*.09),G.rotation.z=Math.cos(k)*.35,G.rotation.x=Math.sin(k)*.35,U.add(G)}if(L.pct>.45){let O=new R(new Ut(.17,0),oe);O.position.y=.32,U.add(O);let k=new R(new gt(.08,.08,5),X);k.position.y=.47,U.add(k)}if(L.state==="ready"){let O=new R(new Pt(.11),me(16498468,.2,.2,{emissive:16498468,emissiveIntensity:1.2}));O.position.y=.78,U.add(O)}U.scale.setScalar(.35+L.pct*.65),T.cropHolder.add(U)});let n=this.store.hasUpgrade("pen_9")?2:this.store.hasUpgrade("pen_6")?1:0;this._applyPastureTier(n),this.pastureUpgradeGroup&&(this.pastureUpgradeGroup.visible=n>=1),this.pastureNurseryGroup&&(this.pastureNurseryGroup.visible=this.store.hasNursery());let r=this.store.hasSecondPen(),a=this.store.hasUpgrade("pen2_9")?2:this.store.hasUpgrade("pen2_6")?1:0;this._applySecondPastureTier(a),this.secondPastureGroup&&(this.secondPastureGroup.visible=r),this.secondPasturePathGroup&&(this.secondPasturePathGroup.visible=r),this.secondPastureUpgradeGroup&&(this.secondPastureUpgradeGroup.visible=a>=1),this.secondPastureNurseryGroup&&(this.secondPastureNurseryGroup.visible=this.store.hasNursery2()),Ms(this.eggsGroup),this.secondPastureEggsGroup&&Ms(this.secondPastureEggsGroup);let o=[],c=[];e.incubators.forEach(T=>{r&&this.secondPastureEggsGroup&&T.pen===2?c.push(T):o.push(T)});let l=(T,I)=>{let D=T.length;T.forEach((V,L)=>{let U=vt[V.animalId],H=this.store.getEggProgress(V,t),X=new R(new Ut(.16,0),me(H.ready?16498468:U.bodyColor,.5));X.scale.set(.85,1.2,.85);let oe=0,$=0;if(D===1)oe=0,$=0;else if(D<=5){let O=L/D*Math.PI*2;oe=Math.cos(O)*.25,$=Math.sin(O)*.25}else if(L===0)oe=0,$=0;else if(L<=4){let O=(L-1)/Math.min(4,D-1)*Math.PI*2;oe=Math.cos(O)*.24,$=Math.sin(O)*.24}else{let O=D-5,k=(L-5)/Math.max(1,O)*Math.PI*2+.4;oe=Math.cos(k)*.44,$=Math.sin(k)*.44}X.position.set(oe,.18,$),X.userData.wobble=H.ready?6:1.5,I.add(X)})};l(o,this.eggsGroup),this.secondPastureEggsGroup&&l(c,this.secondPastureEggsGroup);let h=new Map;(this.animalActors||[]).forEach(T=>{T&&T.uid&&h.set(T.uid,T)}),Ms(this.animalsGroup),this.secondPastureAnimalsGroup&&Ms(this.secondPastureAnimalsGroup),this.animalActors=[];let d=this.pastureBounds,u=this.secondPastureBounds||d,p=T=>[[T.maxX*.45,T.minZ*.45],[T.minX*.25,T.maxZ*.45],[T.maxX*.65,T.maxZ*.4],[T.minX*.6,T.maxZ*.35],[.2,-.15],[T.maxX*.72,-.1],[T.minX*.65,T.maxZ*.68],[.1,T.maxZ*.72],[T.maxX*.68,T.maxZ*.66]],m=p(d),y=p(u),f=0,_=0;e.animals.forEach((T,I)=>{let D=vt[T.animalId],V=this.store.getAnimalProgress(T,t),L=this.store.getByproductProgress(T,t),U=Vp(T.animalId,V.ready),H=r&&this.secondPastureAnimalsGroup&&T.pen===2,X=H?2:1,oe=H?this.secondPastureAnimalsGroup:this.animalsGroup,$=H?u:d,O=H?y:m,k=H?_++:f++,[G,Z]=O[k%O.length],_e=T.uid||`idx_${I}`,w=h.get(_e),A=Math.max(.32,Math.min(.62,(D?.scale||.85)*(V.ready?.52:.36))),F=G,ne=Z,N,ie;if(w&&w.group===X)F=xt.clamp(w.mesh.position.x,$.minX,$.maxX),ne=xt.clamp(w.mesh.position.z,$.minZ,$.maxZ),U.position.set(F,w.mesh.position.y||.08,ne),U.rotation.y=w.mesh.rotation.y||0,N=w.target?w.target.clone():new P(F,.08,ne),ie=typeof w.wait=="number"?w.wait:1.5;else{U.position.set(F,.08,ne);let W=F,J=ne,ce=$.maxX-$.minX,ee=$.maxZ-$.minZ;for(let S=0;S<12;S++){let ae=$.minX+Math.random()*ce,Y=$.minZ+Math.random()*ee;if(!(Math.hypot(ae- -1.05,Y- -.85)<.85+A)&&Math.hypot(ae-F,Y-ne)>=.7){W=ae,J=Y;break}}U.rotation.y=Math.atan2(W-F,J-ne),N=new P(W,.08,J),ie=2+Math.random()*2.5}let z=null;if(L?.ready?z=L.byproduct.icon:V.ready?z="\u2728":T.fedFav?z="\u{1F496}":T.fedCount===0&&(z="\u{1F955}"),z){let W=zp(z);W.position.set(0,1.15,0),U.add(W),U.userData.statusSprite=W}oe.add(U),this.animalActors.push({uid:_e,mesh:U,animalId:T.animalId,radius:A,bounds:$,group:X,nestCenter:[-1.05,-.85],target:N,wait:ie})});let g=e.plots.filter(T=>this.store.isPlotUnlocked(T.index)&&T.cropId&&this.store.getPlotProgress(T,t).state==="ready").length,v=e.incubators.filter(T=>this.store.getEggProgress(T,t).ready).length,x=e.animals.filter(T=>this.store.getAnimalProgress(T,t).ready).length,M=e.animals.filter(T=>this.store.getByproductProgress(T,t)?.ready).length,E=this.store.hasSecondFarm()?this.store.hasGreenhouse()&&this.store.hasGreenhouse2()?"\u{1F33F} \u96D9\u5340\u6EAB\u5BA4\u8FB2\u7530":"\u{1F33E} \u96D9\u5340\u8FB2\u7530":this.store.hasGreenhouse()?"\u{1F33F} \u6EAB\u5BA4\u8FB2\u7530":"\u{1F331} \u6236\u5916\u8FB2\u5730";this.zoneLabels.farm&&(this.zoneLabels.farm.textContent=g>0?`${E} (\u2728${g}\u53EF\u6536)`:E);let b=this.store.hasSecondPen()?this.store.hasNursery()&&this.store.hasNursery2()?"\u{1F31F} \u96D9\u5340\u6046\u6EAB\u7267\u5834":"\u{1F3E1} \u96D9\u5340\u7267\u5834":this.store.hasNursery()?"\u{1F31F} \u6046\u6EAB\u7267\u5834":"\u{1F95A} \u5B75\u86CB\u8207\u7267\u5834";if(this.zoneLabels.animals){let T=v+x+M;this.zoneLabels.animals.textContent=T>0?`${b} (\u2728${T}\u5C31\u7DD2)`:b}this.applyCampLayout()}_getPastureHw(e){let t=e===2?this._secondPastureTier>=0?this._secondPastureTier:0:this._pastureTier>=0?this._pastureTier:0;return([{w:4.8,d:4.2},{w:6.4,d:5.4},{w:8,d:6.6}][t]||{w:4.8,d:4.2}).w*.5}getBuildSpecs(){let e=this.merchantMeta||{x:-9.8,z:-10.5},t=this.firstPastureDefaultPos?this.firstPastureDefaultPos.x:-this._getPastureHw(1),i=this.secondPastureDefaultPos?this.secondPastureDefaultPos.x:this._getPastureHw(2),n={tent:{id:"tent",label:"\u26FA \u5E33\u7BF7",group:this.tentExtRoot,radius:2.15,defaultPos:{x:1.2,z:-11,rot:0},zoneId:"tent",visible:()=>!0},campfire:{id:"campfire",label:"\u{1F525} \u71DF\u706B\uFF06\u6599\u7406",group:this.campfireGroup,radius:1.85,defaultPos:{x:3.4,z:-7.2,rot:0},zoneId:"campfire",visible:()=>!0},merchant:{id:"merchant",label:"\u2693 \u78BC\u982D\u5546\u5E97",group:this.merchantGroup,radius:1.85,defaultPos:{x:e.x,z:e.z,rot:.45},zoneId:"merchant",visible:()=>!0},farm1:{id:"farm1",label:"\u{1F331} \u7B2C\u4E00\u8FB2\u7530",group:this.farmGroup,radius:2.35,pairGroup:"farm",snapStepX:4.8,snapStepZ:3.85,defaultPos:{x:-2.4,z:-1.8,rot:0},zoneId:"farm",visible:()=>!0},farm2:{id:"farm2",label:"\u{1F33E} \u7B2C\u4E8C\u8FB2\u7530",group:this.secondFarmGroup,radius:2.35,pairGroup:"farm",snapStepX:4.8,snapStepZ:3.85,defaultPos:{x:2.4,z:-1.8,rot:0},zoneId:null,visible:()=>!!this.store?.hasSecondFarm?.()},pasture1:{id:"pasture1",label:"\u{1F95A} \u7B2C\u4E00\u7267\u5834",group:this.firstPastureGroup,radius:2.55,pairGroup:"pasture",snapStepX:this._getPastureHw(1)+this._getPastureHw(2),snapStepZ:4.5,defaultPos:{x:t,z:5.2,rot:0},zoneId:"animals",visible:()=>!0},pasture2:{id:"pasture2",label:"\u{1F3E1} \u7B2C\u4E8C\u7267\u5834",group:this.secondPastureGroup,radius:2.55,pairGroup:"pasture",snapStepX:this._getPastureHw(1)+this._getPastureHw(2),snapStepZ:4.5,defaultPos:{x:i,z:5.2,rot:0},zoneId:null,visible:()=>!!this.store?.hasSecondPen?.()}};return(this.pineTrees||[]).forEach(r=>{n[r.id]={id:r.id,label:r.label,group:r.group,radius:1.05,pairGroup:"tree",snapStepX:2.25,snapStepZ:2.25,defaultPos:r.defaultPos,zoneId:null,isTree:!0,visible:()=>!this.store?.camp?.campLayout?.[r.id]?.removed}}),n}getBuildLayoutOccupiedPads(){let e=this.getBuildSpecs(),t=this.store?.camp?.campLayout||{},i=[];return Object.values(e).forEach(n=>{if(!n.visible())return;let r=t[n.id],a=r&&Number.isFinite(Number(r.x))?Number(r.x):n.group?n.group.position.x:n.defaultPos.x,o=r&&Number.isFinite(Number(r.z))?Number(r.z):n.group?n.group.position.z:n.defaultPos.z,c=n.radius+.45;i.push({x:a,z:o,rx:c,rz:c})}),i}applyCampLayout(){let e=this.getBuildSpecs(),t=this.store?.camp?.campLayout||{};Object.values(e).forEach(i=>{if(!i.group)return;let n=t[i.id];if(i.isTree&&(i.group.visible=!(n&&n.removed),!i.group.visible))return;let r=n&&Number.isFinite(Number(n.x))?Number(n.x):i.defaultPos.x,a=n&&Number.isFinite(Number(n.z))?Number(n.z):i.defaultPos.z,o=n&&Number.isFinite(Number(n.rot))?Number(n.rot):i.defaultPos.rot,c=this.getGrassHeight?this.getGrassHeight(r,a):0;if(i.group.position.set(r,c,a),i.group.rotation.y=o,i.zoneId){let l=dn.find(h=>h.id===i.zoneId);l&&l.pos.set(r,c,a)}i.id==="campfire"&&this.fireLight&&this.fireLight.position.set(r,c+1.2,a)}),this.buildSelectedId&&this._updateBuildHighlight()}setBuildMode(e){this.mode=e?"build":"island",this.buildDragging=!1,this.buildDragLastValid=null,this.controls&&(this.controls.enabled=!0),this.labelsContainer&&(this.labelsContainer.style.display=e?"none":"block"),this.selectBuildItem(null),e||this._rebuildFestivalScenery()}hasRemovedTrees(){let e=this.store?.camp?.campLayout||{};return(this.pineTrees||[]).some(t=>!!e[t.id]?.removed)}restoreRemovedTrees(){let e=this.store?.camp?.campLayout?JSON.parse(JSON.stringify(this.store.camp.campLayout)):{},t=!1;(this.pineTrees||[]).forEach(i=>{e[i.id]?.removed&&(delete e[i.id].removed,t=!0),i.group.visible=!0}),t&&this.store.saveCampLayout(e),this.applyCampLayout(),this._rebuildFestivalScenery(),this.store.toast("\u{1F332} \u5DF2\u6062\u5FA9\u6240\u6709\u780D\u9664\u7684\u677E\u6A39")}selectBuildItem(e){let t=this.getBuildSpecs(),i=e&&t[e]&&t[e].visible()?t[e]:null;if(this.buildSelectedId=i?i.id:null,this._updateBuildHighlight(),this.callbacks.onBuildSelect){let n=i&&i.group?(Math.round((Number(i.group.rotation.y)||0)*180/Math.PI)%360+360)%360:0;this.callbacks.onBuildSelect(i?{id:i.id,label:i.label,isTree:!!i.isTree,rotDeg:n}:null)}}setSelectedBuildRotationDeg(e,t=!0){if(!this.buildSelectedId)return 0;let n=this.getBuildSpecs()[this.buildSelectedId];if(!n||!n.group)return 0;let r=(Math.round(Number(e)||0)%360+360)%360;return n.group.rotation.y=r*(Math.PI/180),t&&this.saveCurrentCampLayout(),r}rotateSelectedBuildItem(){if(!this.buildSelectedId)return 0;let t=this.getBuildSpecs()[this.buildSelectedId];if(!t||!t.group)return 0;let i=Math.round((Number(t.group.rotation.y)||0)*180/Math.PI);return this.setSelectedBuildRotationDeg(i+15,!0)}removeSelectedBuildItem(){if(!this.buildSelectedId)return;let t=this.getBuildSpecs()[this.buildSelectedId];!t||!t.isTree||!t.group||(t.group.visible=!1,this.saveCurrentCampLayout(t.id),this.selectBuildItem(null),this.store.toast("\u{1FA93} \u5DF2\u780D\u9664\u677E\u6A39\uFF08\u53EF\u9EDE\u300C\u{1F332} \u6062\u5FA9\u6A39\u6728\u300D\u5FA9\u539F\uFF09"))}resetCampLayout(){this.store.resetCampLayout(),this.applyCampLayout(),this.selectBuildItem(null),this._rebuildFestivalScenery(),this.store.toast("\u21BA \u5DF2\u6062\u5FA9\u9810\u8A2D\u71DF\u5730\u914D\u7F6E")}_applyBuildSnap(e,t,i){let n=this.getBuildSpecs(),r=t,a=i,o=null;if(e.pairGroup){let c=1.05;for(let l of Object.values(n)){if(l.id===e.id||!l.visible()||!l.group||l.pairGroup!==e.pairGroup)continue;let h=l.group.position.x,d=l.group.position.z,u=e.snapStepX||e.radius+l.radius,p=e.snapStepZ||e.radius+l.radius;if(Math.hypot(t-h,i-d)>Math.max(u,p)+1.6)continue;let m=l.group.rotation.y,y=Math.cos(m),f=Math.sin(m),_=[[h+u*y,d-u*f],[h-u*y,d+u*f],[h+p*f,d+p*y],[h-p*f,d-p*y]];for(let[g,v]of _){let x=Math.hypot(t-g,i-v);x<c&&(c=x,r=g,a=v,o=m)}}}if(o===null)for(let c of Object.values(n))c.id===e.id||!c.visible()||!c.group||e.pairGroup&&c.pairGroup!==e.pairGroup||!e.pairGroup&&Math.hypot(t-c.group.position.x,i-c.group.position.z)>6.5||(Math.abs(r-c.group.position.x)<.32&&(r=c.group.position.x),Math.abs(a-c.group.position.z)<.32&&(a=c.group.position.z));return{x:r,z:a,snappedRot:o}}isBuildSpotValid(e,t,i){let n=this.getBuildSpecs(),r=n[e];if(!r)return!1;let a=Math.atan2(i,t),o=this._islandScaleFn?this._islandScaleFn(a):1,c=Math.max(4,14.2*o-r.radius*.45);if(Math.hypot(t,i)>c)return!1;for(let h of Object.values(n)){if(h.id===e||!h.visible()||!h.group)continue;let d=r.pairGroup&&h.pairGroup===r.pairGroup?.78:.88,u=(r.radius+h.radius)*d;if(Math.hypot(t-h.group.position.x,i-h.group.position.z)<u)return!1}let l=this.airshipDockMeta||{x:-7.1,z:-12.1};return!(Math.hypot(t-l.x,i-l.z)<r.radius+2.4)}saveCurrentCampLayout(e=null){let t=this.getBuildSpecs(),i=this.store?.camp?.campLayout||{},n={};Object.values(t).forEach(r=>{if(!r.group)return;let a=r.isTree&&(r.id===e||!r.group.visible||!!(i[r.id]?.removed&&!r.group.visible));n[r.id]={x:Math.round(r.group.position.x*100)/100,z:Math.round(r.group.position.z*100)/100,rot:Math.round(r.group.rotation.y*1e3)/1e3,...a?{removed:!0}:{}}}),this.store.saveCampLayout(n)}_updateBuildHighlight(e=!0){if(!this.buildHighlightMesh){let i=new ir(.88,1,36);i.rotateX(-Math.PI/2);let n=new Ft({color:3003583,side:hn,transparent:!0,opacity:.9});this.buildHighlightMesh=new R(i,n),this.buildHighlightMesh.visible=!1,this.islandGroup.add(this.buildHighlightMesh)}if(this.mode!=="build"||!this.buildSelectedId){this.buildHighlightMesh.visible=!1;return}let t=this.getBuildSpecs()[this.buildSelectedId];if(!t||!t.group){this.buildHighlightMesh.visible=!1;return}this.buildHighlightMesh.visible=!0,this.buildHighlightMesh.position.set(t.group.position.x,t.group.position.y+.14,t.group.position.z),this.buildHighlightMesh.scale.setScalar(t.radius),this.buildHighlightMesh.material.color.setHex(e?3003583:15680580)}_rebuildFestivalScenery(){this.activeFestival&&(this.festivalGroup&&(Ms(this.festivalGroup),this.islandGroup.remove(this.festivalGroup),this.festivalGroup=null),this.festivalPoints&&(this.scene.remove(this.festivalPoints),this.festivalPoints.geometry&&this.festivalPoints.geometry.dispose(),this.festivalPoints.material&&this.festivalPoints.material.dispose(),this.festivalPoints=null),this.festivalSkyLanterns=[],this._buildFestivalScenery())}_bindEvents(){window.addEventListener("resize",()=>this._updateCameraPose());let e=0,t=0,i=new P;this.canvas.addEventListener("pointerdown",n=>{if(e=n.clientX,t=n.clientY,this.mode!=="build")return;let r=this.canvas.getBoundingClientRect();this.pointer.x=(n.clientX-r.left)/r.width*2-1,this.pointer.y=-((n.clientY-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);let o=this.raycaster.intersectObjects(this.zoneHitMeshes,!1).find(c=>c.object.userData.buildId)?.object.userData.buildId||null;if(o){this.buildSelectedId!==o&&this.selectBuildItem(o);let c=this.getBuildSpecs()[o];c&&c.group&&(this.buildDragging=!0,this.buildDragLastValid={x:c.group.position.x,z:c.group.position.z},this.controls&&(this.controls.enabled=!1))}}),this.canvas.addEventListener("pointermove",n=>{if(this.mode!=="build"||!this.buildDragging||!this.buildSelectedId)return;let r=this.canvas.getBoundingClientRect();if(this.pointer.x=(n.clientX-r.left)/r.width*2-1,this.pointer.y=-((n.clientY-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),!this.raycaster.ray.intersectPlane(this.buildGroundPlane,i))return;let a=this.getBuildSpecs()[this.buildSelectedId];if(!a||!a.group)return;let o=Math.atan2(i.z,i.x),c=this._islandScaleFn?this._islandScaleFn(o):1,l=Math.max(4,14.2*c-a.radius*.45),h=Math.hypot(i.x,i.z),d=h>l?i.x/h*l:i.x,u=h>l?i.z/h*l:i.z,p=this._applyBuildSnap(a,d,u),m=p.x,y=p.z,f=this.getGrassHeight?this.getGrassHeight(m,y):0;if(a.group.position.set(m,f,y),p.snappedRot!==null&&Math.abs(a.group.rotation.y-p.snappedRot)>.001&&(a.group.rotation.y=p.snappedRot,this.callbacks.onBuildSelect)){let g=(Math.round((p.snappedRot||0)*180/Math.PI)%360+360)%360;this.callbacks.onBuildSelect({id:a.id,label:a.label,isTree:!!a.isTree,rotDeg:g})}if(a.zoneId){let g=dn.find(v=>v.id===a.zoneId);g&&g.pos.set(m,f,y)}a.id==="campfire"&&this.fireLight&&this.fireLight.position.set(m,f+1.2,y);let _=this.isBuildSpotValid(a.id,m,y);this._updateBuildHighlight(_)}),this.canvas.addEventListener("pointerup",n=>{if(this.mode==="build"){if(this.buildDragging&&this.buildSelectedId){let o=this.getBuildSpecs()[this.buildSelectedId];if(this.buildDragging=!1,this.controls&&(this.controls.enabled=!0),o&&o.group){if(!this.isBuildSpotValid(o.id,o.group.position.x,o.group.position.z)&&this.buildDragLastValid){let l=this.buildDragLastValid.x,h=this.buildDragLastValid.z,d=this.getGrassHeight?this.getGrassHeight(l,h):0;if(o.group.position.set(l,d,h),o.zoneId){let u=dn.find(p=>p.id===o.zoneId);u&&u.pos.set(l,d,h)}o.id==="campfire"&&this.fireLight&&this.fireLight.position.set(l,d+1.2,h),this.store.toast("\u26A0\uFE0F \u6B64\u8655\u8207\u5176\u4ED6\u8A2D\u65BD\u6216\u908A\u754C\u91CD\u758A")}else this.saveCurrentCampLayout();this._updateBuildHighlight(!0)}this.buildDragLastValid=null;return}if(Math.hypot(n.clientX-e,n.clientY-t)<=8){let o=this.canvas.getBoundingClientRect();this.pointer.x=(n.clientX-o.left)/o.width*2-1,this.pointer.y=-((n.clientY-o.top)/o.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);let l=this.raycaster.intersectObjects(this.zoneHitMeshes,!1).find(h=>h.object.userData.buildId)?.object.userData.buildId||null;this.selectBuildItem(l)}return}if(Math.hypot(n.clientX-e,n.clientY-t)>8)return;let r=this.canvas.getBoundingClientRect();if(this.pointer.x=(n.clientX-r.left)/r.width*2-1,this.pointer.y=-((n.clientY-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),this.mode==="tent"){let o=this.raycaster.intersectObjects(this.tentHitMeshes,!0);o.length>0&&o[0].object.userData.tentObj&&this.callbacks.onTentObjectClick&&this.callbacks.onTentObjectClick(o[0].object.userData.tentObj);return}let a=this.raycaster.intersectObjects(this.zoneHitMeshes,!1);a.length>0&&a[0].object.userData.zoneId&&this.callbacks.onZoneInteract&&this.callbacks.onZoneInteract(a[0].object.userData.zoneId)})}_updateAnimations(e){if(this.flameParts.forEach((i,n)=>{let r=.86+Math.sin(this.elapsed*(8.5+n*2.4)+n*1.3)*.18,a=.94+Math.cos(this.elapsed*(6+n*1.9)+n)*.08;i.scale.set(a,r,a),i.rotation.x=Math.sin(this.elapsed*(4.5+n)+n)*.09}),this.flameSparks&&this.flameSparks.forEach(i=>{let n=(this.elapsed*.9+i.userData.phase)%1.4;i.position.y=.45+n*.95,i.position.x=i.userData.baseX+Math.sin(this.elapsed*5+i.userData.phase)*.08,i.position.z=i.userData.baseZ+Math.cos(this.elapsed*4.5+i.userData.phase)*.08;let r=Math.max(.05,1-n/1.4);i.scale.setScalar(r)}),Fe.water&&(Fe.water.offset.y+=e*.85),this.swayingFlora&&this.swayingFlora.forEach(i=>{i.group.rotation.z=Math.sin(this.elapsed*2.1+i.phase)*i.amp,i.group.rotation.x=Math.cos(this.elapsed*1.6+i.phase*.7)*(i.amp*.65)}),this.distantIslands&&this.distantIslands.forEach(i=>{i.position.y=i.userData.baseY+Math.sin(this.elapsed*.75+i.userData.phase)*.35}),this.distantSpinners&&this.distantSpinners.forEach(i=>{i.mesh.rotation.y+=e*i.speed}),this.festivalPoints&&this.festivalPoints.geometry){let i=this.festivalPoints.geometry.getAttribute("position"),{mode:n,speeds:r,count:a}=this.festivalPoints.userData;for(let o=0;o<a;o++){let c=i.getX(o),l=i.getY(o),h=r[o]||1;n==="rise"?(l+=e*h,l>14&&(l=-1)):(l-=e*h,l<-2&&(l=16)),c+=Math.sin(this.elapsed*.9+o*.7)*e*.25,i.setXY(o,c,l)}i.needsUpdate=!0}if(this.festivalSkyLanterns&&this.festivalSkyLanterns.length&&this.festivalSkyLanterns.forEach(i=>{i.position.y+=e*i.userData.speed,i.position.x=i.userData.baseX+Math.sin(this.elapsed*.7+i.userData.phase)*.45,i.position.y>16&&(i.position.y=.5)}),this.airshipMesh){let i=this.airshipBaseY||2.6;this.airshipMesh.position.y=i+Math.sin(this.elapsed*1.35)*.14,this.airshipMesh.rotation.z=Math.sin(this.elapsed*.85)*.025,this.airshipMesh.rotation.x=Math.cos(this.elapsed*1.05)*.018}this.airshipProps&&this.airshipProps.length?this.airshipProps.forEach(i=>{i.rotation.x+=e*12}):this.airshipProp&&(this.airshipProp.rotation.x+=e*11),this.fireLight.intensity=2.3+Math.sin(this.elapsed*11)*.45,this.crystals.forEach((i,n)=>{i.rotation.y+=e*(.4+n%2*.2)}),this.clouds.forEach(i=>{i.userData.angle+=i.userData.speed*e,i.position.x=Math.cos(i.userData.angle)*i.userData.dist,i.position.z=Math.sin(i.userData.angle)*i.userData.dist}),this.eggsGroup.children.forEach((i,n)=>{i.rotation.z=Math.sin(this.elapsed*(i.userData.wobble||1.5)+n)*.16}),this.secondPastureEggsGroup&&this.secondPastureEggsGroup.children.forEach((i,n)=>{i.rotation.z=Math.sin(this.elapsed*(i.userData.wobble||1.5)+n)*.16});let t=this.pastureBounds||{minX:-1.62,maxX:1.62,minZ:-1.36,maxZ:1.36};this.animalActors.forEach((i,n)=>{let r=i.bounds||t,a=r.maxX-r.minX,o=r.maxZ-r.minZ;if(i.wait-=e,i.wait<=0){let m=i.mesh.position.x,y=i.mesh.position.z;for(let f=0;f<14;f++){let _=r.minX+Math.random()*a,g=r.minZ+Math.random()*o;if(i.nestCenter&&Math.hypot(_-i.nestCenter[0],g-i.nestCenter[1])<.85+i.radius)continue;let v=!0;for(let x=0;x<this.animalActors.length;x++){if(x===n)continue;let M=this.animalActors[x];if(M.group!==i.group)continue;let E=i.radius+M.radius+.22;if(Math.hypot(_-M.mesh.position.x,g-M.mesh.position.z)<E||Math.hypot(_-M.target.x,g-M.target.z)<E){v=!1;break}}if(v){m=_,y=g;break}}i.target.set(m,.08,y),i.wait=2.4+Math.random()*3.2}let c=i.target.x-i.mesh.position.x,l=i.target.z-i.mesh.position.z,h=Math.hypot(c,l),{headGroup:d,tail:u,statusSprite:p}=i.mesh.userData;if(h>.12){let m=Math.min(h,e*.78);i.mesh.position.x+=c/h*m,i.mesh.position.z+=l/h*m;let f=Math.atan2(c,l)-i.mesh.rotation.y;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;i.mesh.rotation.y+=f*Math.min(1,e*8),i.mesh.position.y=.08+Math.abs(Math.sin(this.elapsed*7+n))*.06,d&&(d.rotation.x=Math.sin(this.elapsed*7+n)*.08,d.rotation.y=0)}else{i.mesh.position.y=.08;let m=this.elapsed*2.4+n*1.7;if(d)if(i.animalId==="chicken"||i.animalId==="duck"){let y=Math.max(0,Math.sin(m*2.2));d.rotation.x=y>.55?(y-.55)*1.35:0,d.rotation.y=Math.sin(m*.7)*.18}else i.animalId==="pig"?(d.rotation.x=.25+Math.max(0,Math.sin(m*1.8))*.3,d.rotation.y=Math.sin(m*3.1)*.16):(d.rotation.x=Math.max(0,Math.sin(m*.9))*.42,d.rotation.y=Math.sin(m*.5)*.12)}u&&(i.animalId==="cow"||i.animalId==="sheep"||i.animalId==="pig")&&(u.rotation.z=Math.sin(this.elapsed*5.2+n*2.1)*.32),p&&(p.position.y=1.15+Math.sin(this.elapsed*3.4+n)*.06)});for(let i=0;i<this.animalActors.length;i++)for(let n=i+1;n<this.animalActors.length;n++){let r=this.animalActors[i],a=this.animalActors[n];if(r.group!==a.group)continue;let o=a.mesh.position.x-r.mesh.position.x,c=a.mesh.position.z-r.mesh.position.z,l=Math.hypot(o,c),h=r.radius+a.radius+.16;if(l<h){l<.001&&(o=1,c=0,l=1);let d=(h-l)*.5,u=o/l,p=c/l;r.mesh.position.x-=u*d,r.mesh.position.z-=p*d,a.mesh.position.x+=u*d,a.mesh.position.z+=p*d,(Math.hypot(r.target.x-a.mesh.position.x,r.target.z-a.mesh.position.z)<h||Math.hypot(r.target.x-r.mesh.position.x,r.target.z-r.mesh.position.z)<.35)&&(r.target.set(r.mesh.position.x,.08,r.mesh.position.z),r.wait=Math.max(r.wait,1.2+Math.random()*1.5)),(Math.hypot(a.target.x-r.mesh.position.x,a.target.z-r.mesh.position.z)<h||Math.hypot(a.target.x-a.mesh.position.x,a.target.z-a.mesh.position.z)<.35)&&(a.target.set(a.mesh.position.x,.08,a.mesh.position.z),a.wait=Math.max(a.wait,1.2+Math.random()*1.5))}}this.animalActors.forEach(i=>{let n=i.bounds||t;if(i.mesh.position.x=xt.clamp(i.mesh.position.x,n.minX,n.maxX),i.mesh.position.z=xt.clamp(i.mesh.position.z,n.minZ,n.maxZ),i.nestCenter){let r=i.mesh.position.x-i.nestCenter[0],a=i.mesh.position.z-i.nestCenter[1],o=Math.hypot(r,a),c=.8+i.radius;o<c&&o>.001&&(i.mesh.position.x=i.nestCenter[0]+r/o*c,i.mesh.position.z=i.nestCenter[1]+a/o*c)}i.target.x=xt.clamp(i.target.x,n.minX,n.maxX),i.target.z=xt.clamp(i.target.z,n.minZ,n.maxZ)})}_updateLabelPositions(){if(this.mode!=="island")return;let e=window.innerWidth,t=window.innerHeight;dn.forEach(i=>{let n=this.zoneLabels[i.id];if(!n)return;let r=new P(i.pos.x,i.labelY??2.2,i.pos.z).project(this.camera);if(r.z>1)n.style.opacity="0",n.style.pointerEvents="none";else{let a=(r.x*.5+.5)*e,o=(-r.y*.5+.5)*t;n.style.opacity="1",n.style.pointerEvents="auto",n.style.transform=`translate(-50%, -50%) translate(${a}px, ${o}px)`}})}_animate(){requestAnimationFrame(()=>this._animate());let e=Math.min(.05,this.clock.getDelta());if(!(this._contextLost||document.visibilityState==="hidden")){if(this.elapsed+=e,this._updateAnimations(e),this.tentCtrl&&this.tentCtrl.update(e,this.elapsed),this.controls){if(this.mode!=="tent"){let t=this.controls.target.x,i=this.controls.target.z,n=xt.clamp(t,-11,11),r=xt.clamp(i,-11,11);(n!==t||r!==i)&&(this.camera.position.x+=n-t,this.camera.position.z+=r-i,this.controls.target.x=n,this.controls.target.z=r),this.controls.target.y!==0&&(this.camera.position.y-=this.controls.target.y,this.controls.target.y=0)}this.controls.update()}this.renderer.render(this.scene,this.camera),this._updateLabelPositions()}}};var Ga={egg_chicken:`<svg viewBox="0 0 48 48" fill="none">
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
  </svg>`};function Wp(s){return`<svg viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="43" rx="12" ry="2.5" fill="#000" opacity="0.22"/>
    <rect x="9" y="8" width="30" height="34" rx="5" fill="#e7cfa8" stroke="#78350f" stroke-width="2"/>
    <path d="M9 14 H39" stroke="#92400e" stroke-width="1.6"/>
    <rect x="12" y="17" width="24" height="21" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
    <g transform="translate(12 16) scale(0.5)">${s.replace(/<svg[^>]*>|<\/svg>/g,"").replace(/id="ic_/g,'id="seed_ic_').replace(/url\(#ic_/g,"url(#seed_ic_")}</g>
    <circle cx="36" cy="37" r="6.5" fill="#22c55e" stroke="#14532d" stroke-width="1.6"/>
    <path d="M36 40 V34 M36 36 Q39 33 40 35" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`}function Et(s,e="\u{1F4E6}",t=""){let i=t?`rpg-svg-icon sz-${t}`:"rpg-svg-icon";if(Ga[s])return`<span class="${i}">${Ga[s]}</span>`;if(s.startsWith("seed_")){let n="crop_"+s.slice(5);if(Ga[n])return`<span class="${i}">${Wp(Ga[n])}</span>`}return`<span class="rpg-emoji-fallback">${e}</span>`}var Se=s=>document.getElementById(s),pe=new ur,ut=null,si=null,un="buy";var bs="campfire",lr=null;function pn(s){let e=Se("toast");e&&(e.textContent=s,e.classList.add("show"),clearTimeout(pn._t),pn._t=setTimeout(()=>e.classList.remove("show"),2600))}pe.onToast(pn);function ad(){Se("hudCoins").textContent=pe.coins.toLocaleString(),Se("hudName").textContent=pe.nickname||"\u6C42\u751F\u5192\u96AA\u8005";let s=Object.values(pe.camp.bag).reduce((o,c)=>o+(Number(c)||0),0);Se("hudBagCount").textContent=String(s);let e=Se("hudFriendBadge");if(e){let o=Number(pe.unreadSocial||0);e.textContent=o>9?"9+":String(o),e.style.display=o>0?"inline-block":"none"}let t=Se("hudRadarCount");if(t){let o=Number(pe.onlineCount||0);t.textContent=o>0?`${o}\u4EBA`:"\u5728\u7DDA"}let i=new Date,n=`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`,r=Se("btnDailyClaim");if(r){let o=pe.lastClaimDate===n;r.textContent=o?"\u2705 \u5DF2\u7C3D\u5230":"\u{1FA82} \u7C3D\u5230 +100",r.className=`hud-mini-btn ${o?"done":"ready"}`}let a=Se("btnReliefClaim");if(a){let o=pe.coins<50;a.textContent=o?"\u{1F6DF} \u9818\u6551\u6FDF +100":"\u{1F6DF} \u6551\u6FDF\u91D1",a.className=`hud-mini-btn ${o?"relief-ready":"done"}`}}function Bn(){Fa();let s=Se("feedPromptBackdrop"),e=Se("feedPromptBody");s&&s.classList.remove("active"),e&&(e.innerHTML="")}function cr(){Bn(),si=null,Se("modalBackdrop").classList.remove("active"),Se("modalBody").innerHTML="",Fa()}var od=0;function On(s,e,t){od=Date.now(),si={type:s,title:e,renderFn:t},Se("modalTitle").textContent=typeof e=="function"?e():e,Se("modalBackdrop").classList.add("active"),t()}function ws(){si&&typeof si.renderFn=="function"&&(typeof si.title=="function"&&(Se("modalTitle").textContent=si.title()),si.renderFn())}var ar="sweet_potato";function Xp(){On("farm",()=>pe.hasSecondFarm()?`${pe.hasGreenhouse()&&pe.hasGreenhouse2()?"\u{1F33F} \u96D9\u5340\u6EAB\u5BA4\u8FB2\u7530":"\u{1F33E} \u96D9\u5340\u8FB2\u7530"}\uFF08\u5171 ${pe.getUnlockedPlotCount()} \u683C\uFF09`:pe.hasGreenhouse()?"\u{1F33F} \u6EAB\u5BA4\u8FB2\u7530\uFF08\u52A0\u901F 35% \xB7 \u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09":"\u{1F331} \u6236\u5916\u8FB2\u5730\uFF08\u96E2\u7DDA\u7167\u5E38\u6210\u9577\uFF09",()=>{let e=pe.getUnlockedPlotCount(),t=pe.hasGreenhouse(),i=pe.hasSecondFarm(),n=Date.now(),r=Se("modalBody"),a=Object.values(Lt).map(h=>{let d=pe.getTotalItemCount(`seed_${h.id}`),u=h.seedPrice===0?"\u514D\u8CBB\u7121\u9650":d>0?`\u5EAB\u5B58 ${d}`:`\u{1F4B0}${h.seedPrice.toLocaleString()}`,p=t?h.growSec*.65:h.growSec;return`
          <button type="button" class="seed-pill ${ar===h.id?"active":""}" data-crop="${h.id}">
            <div class="seed-pill-icon">${Et(`seed_${h.id}`,h.icon,"plot")}</div>
            <span class="seed-pill-name">${h.name}</span>
            <small class="seed-pill-meta">${Zt(p)} \xB7 ${u}</small>
          </button>
        `}).join(""),o=(h,d)=>{if(!pe.isPlotUnlocked(d))return'<div class="plot-card locked"><div>\u{1F512}</div><small>\u672A\u958B\u58BE</small></div>';if(!h.cropId)return`
          <button type="button" class="plot-card empty" data-plant="${d}">
            <div class="plot-icon">\u{1F7EB}</div>
            <div class="plot-title">\u7A7A\u5730 #${d+1}</div>
            <small>\u9EDE\u6B64\u7A2E\u690D</small>
          </button>
        `;let u=Lt[h.cropId],p=pe.getPlotProgress(h,n);return p.state==="ready"?`
          <button type="button" class="plot-card ready" data-harvest="${d}">
            <div class="plot-icon">${Et(`crop_${u.id}`,u.icon,"plot")}</div>
            <div class="plot-title">${u.name}</div>
            <small class="ready-tag">\u2728 \u9EDE\u64CA\u6536\u6210</small>
          </button>
        `:`
        <div class="plot-card growing" data-plot-state="growing" data-plot-idx="${d}">
          <div class="plot-icon">${Et(`crop_${u.id}`,u.icon,"plot")}</div>
          <div class="plot-title">${u.name}</div>
          <div class="mini-bar"><span data-plot-bar="${d}" style="width:${Math.round(p.pct*100)}%"></span></div>
          <small data-plot-rem="${d}">${Zt(p.remSec)}</small>
          ${h.watered?'<span class="watered-badge">\u{1F4A7}\u5DF2\u52A0\u901F</span>':`<button type="button" class="btn-tiny" data-water="${d}">\u{1F4A7}\u6F86\u6C34 -20%</button>`}
        </div>
      `},c=pe.camp.plots.slice(0,12).map((h,d)=>o(h,d)).join(""),l=i?pe.camp.plots.slice(12,24).map((h,d)=>o(h,d+12)).join(""):"";r.innerHTML=`
      <div class="panel-tip">\u9078\u64C7\u4E0A\u65B9\u7A2E\u5B50\uFF0C\u9EDE\u64CA\u4E0B\u65B9\u7A7A\u5730\u7ACB\u5373\u7A2E\u690D\uFF01<b>\u5730\u74DC\u82D7\u6C38\u4E45\u514D\u8CBB</b>\uFF0C\u7834\u7522\u4E5F\u80FD\u96A8\u6642\u6771\u5C71\u518D\u8D77\u3002</div>
      <div class="seed-picker">${a}</div>
      <div class="action-bar">
        <button type="button" class="btn-gold" id="btnHarvestAll">\u{1F33E} \u4E00\u9375\u6536\u6210\u5168\u90E8</button>
        <button type="button" class="btn-secondary" id="btnPlantAll">\u{1F331} \u7A7A\u5730\u5168\u7A2E\u300C${Lt[ar].name}\u300D</button>
      </div>
      ${i?`<div class="section-head">\u{1F33F} \u7B2C\u4E00\u8FB2\u7530\uFF08#1\uFF5E#12${pe.hasGreenhouse()?" \xB7 \u6EAB\u5BA4\u52A0\u901F 35%":""}\uFF09</div>`:""}
      <div class="plots-grid">${c}</div>
      ${i?`<div class="section-head">\u{1F33E} \u7B2C\u4E8C\u8FB2\u7530\uFF08#13\uFF5E#24${pe.hasGreenhouse2()?" \xB7 \u6EAB\u5BA4\u52A0\u901F 35%":""}\uFF09</div><div class="plots-grid">${l}</div>`:""}
    `,r.querySelectorAll("[data-crop]").forEach(h=>{h.onclick=()=>{ar=h.dataset.crop,ws()}}),r.querySelectorAll("[data-plant]").forEach(h=>{h.onclick=()=>pe.plantPlot(Number(h.dataset.plant),ar)}),r.querySelectorAll("[data-water]").forEach(h=>{h.onclick=()=>pe.waterPlot(Number(h.dataset.water))}),r.querySelectorAll("[data-harvest]").forEach(h=>{h.onclick=()=>pe.harvestPlot(Number(h.dataset.harvest))}),Se("btnHarvestAll").onclick=()=>pe.harvestAllReady(),Se("btnPlantAll").onclick=()=>{let h=0;for(let d=0;d<24;d++)if(pe.isPlotUnlocked(d)&&!pe.camp.plots[d].cropId)if(pe.plantPlot(d,ar))h++;else break;h===0&&pn("\u{1F331} \u76EE\u524D\u6C92\u6709\u7A7A\u5730\u6216\u91D1\u5E63\u4E0D\u8DB3")}})}function Fa(){lr&&lr.raf&&cancelAnimationFrame(lr.raf),lr=null}function jp(s){Fa();let e=kn.find(c=>c.id===s);if(!e||!pe.canCook(e)){pe.cookRecipe(s,!1);return}let t=Se("feedPromptBackdrop"),i=Se("feedPromptBody");if(!t||!i){pe.cookRecipe(s,!1);return}Se("feedPromptTitle").textContent=`\u{1F525} \u6293\u6E96\u706B\u5019\u30FB${e.icon} ${e.name}`,i.innerHTML=`
    <div class="fire-game-box" style="margin-bottom:0;">
      <div class="fire-game-title">\u7784\u6E96\u7DA0\u8272\u5340\u57DF\u8D77\u934B\uFF0C\u53EF\u5F97 +25% \u5B8C\u7F8E\u5C0F\u8CBB\uFF01</div>
      <div class="fire-track"><div class="fire-sweet"></div><div class="fire-cursor" id="fireCursor"></div></div>
      <div style="display:flex;gap:8px;margin-top:4px;">
        <button type="button" class="btn-secondary btn-sm" id="btnCancelFire">\u53D6\u6D88</button>
        <button type="button" class="btn-gold full" id="btnHitFire" style="flex:1;">\u{1F525} \u5C31\u662F\u73FE\u5728\u30FB\u8D77\u934B\uFF01</button>
      </div>
    </div>
  `,t.classList.add("active");let n=performance.now(),r={pos:0,raf:0};lr=r;let a=c=>{r.pos=(Math.sin((c-n)/1e3*1.45*Math.PI)+1)/2;let l=Se("fireCursor");l&&(l.style.left=`${r.pos*100}%`),r.raf=requestAnimationFrame(a)};r.raf=requestAnimationFrame(a);let o=Se("btnCancelFire");o&&(o.onclick=Bn),Se("btnHitFire").onclick=()=>{let c=r.pos>=.38&&r.pos<=.62;Bn(),pe.cookRecipe(s,c)}}function $p(){pe.hasUpgrade("kitchen")||(bs="campfire"),On("campfire","\u{1F525} \u71DF\u706B\u8207\u6599\u7406\u52A0\u5DE5\u53F0",()=>{let s=Se("modalBody"),e=pe.hasUpgrade("kitchen"),t=kn.filter(n=>n.station===bs);s.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${bs==="campfire"?"active":""}" data-st="campfire">\u{1F525} \u71DF\u706B\u76F4\u70E4\uFF08\u514D\u8CBB\uFF09</button>
        <button type="button" class="subtab ${bs==="kitchen"?"active":""}" data-st="kitchen">\u{1F372} \u9032\u968E\u6599\u7406\u53F0 ${e?"":"\u{1F512}"}</button>
      </div>
      ${bs==="kitchen"&&!e?`<div class="lock-banner"><div>\u{1F512} \u5C1A\u672A\u89E3\u9396\u6599\u7406\u53F0\uFF01\u89E3\u9396\u5F8C\u53EF\u88FD\u4F5C\u9AD8\u50F9\u6FC3\u6E6F\u3001\u70E4\u9D28\u3001\u7159\u71FB\u57F9\u6839\u3001\u725B\u6392\u8207 580 \u5E63\u8907\u5408\u6599\u7406\u3002</div><button type="button" class="btn-gold" id="btnQuickUnlockKitchen">\u89E3\u9396\u6599\u7406\u53F0\uFF08\u{1F4B0} ${qi.find(n=>n.id==="kitchen")?.price??450} \u5E63\uFF09</button></div>`:""}
      <div class="recipe-list">
        ${t.map(n=>{let r=Object.entries(n.ingredients).map(([o,c])=>`<span class="${pe.getTotalItemCount(o)>=c?"ok":"lack"}">${Et(o,Ke[o].icon,"xs")} ${Ke[o].name} ${pe.getTotalItemCount(o)}/${c}</span>`).join(" \uFF0B "),a=pe.canCook(n);return`
              <div class="recipe-card">
                <div class="recipe-main">
                  <div class="recipe-title">${Et(n.id,n.icon,"sm")} ${n.name} <span class="price-tag">\u8CE3 \u{1F4B0}${n.sellPrice}</span></div>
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
    `,s.querySelectorAll("[data-st]").forEach(n=>{n.onclick=()=>{bs=n.dataset.st,Fa(),ws()}});let i=Se("btnQuickUnlockKitchen");i&&(i.onclick=()=>pe.buyUpgrade("kitchen")),s.querySelectorAll("[data-cook]").forEach(n=>{n.onclick=()=>pe.cookRecipe(n.dataset.cook,!1)}),s.querySelectorAll("[data-fire]").forEach(n=>{n.onclick=()=>jp(n.dataset.fire)})})}var or=1;function qp(){On("animals",()=>pe.hasSecondPen()?`\u{1F31F} \u96D9\u5340\u52D5\u7269\u7267\u5834\uFF08\u5171 ${pe.getPenCapacity()} \u96BB\uFF09`:pe.hasNursery()?"\u{1F31F} \u6046\u6EAB\u751F\u614B\u7267\u5834\uFF08\u5B75\u5316\u30FB\u6210\u9577\u52A0\u901F 35%\uFF09":"\u{1F95A} \u5B75\u86CB\u5DE2\u8207\u52D5\u7269\u7267\u5834",()=>{let e=Se("modalBody"),t=Date.now(),i=pe.hasSecondPen();i||(or=1);let n=pe.hasNursery(),r=pe.hasNursery2(),a=pe.getPenSlotsUsed(1),o=pe.getPen1Capacity(),c=pe.getPenSlotsUsed(2),l=pe.getPen2Capacity(),h=Object.values(vt).map(u=>({a:u,count:pe.getTotalItemCount(`egg_${u.id}`)})).filter(u=>u.count>0),d=(u,p)=>{let m=pe.camp.animals.filter(g=>(g.pen||1)===u),y=pe.camp.incubators.filter(g=>(g.pen||1)===u),f=[...m.map(g=>({kind:"animal",item:g})),...y.map(g=>({kind:"egg",item:g}))],_=[];for(let g=0;g<9;g++)if(g<f.length){let v=f[g];if(v.kind==="egg"){let x=v.item,M=vt[x.animalId],E=pe.getEggProgress(x,t);_.push(`
              <div class="ranch-cell occupied ${E.ready?"ready":""}">
                <div class="ranch-cell-top">
                  <span class="ranch-cell-name">${M.eggName}</span>
                  <span class="ranch-cell-fav">${E.ready?"\u2728":"\u{1F95A}"}</span>
                </div>
                <div class="ranch-cell-icon">${Et(`egg_${M.id}`,M.icon,"plot")}</div>
                <div class="mini-bar"><span data-egg-bar="${x.uid}" style="width:${Math.round(E.pct*100)}%"></span></div>
                <small class="ranch-cell-rem" data-egg-rem="${x.uid}">${E.ready?"\u2728\u53EF\u7834\u6BBC":Zt(E.remSec)}</small>
                <div class="ranch-cell-actions">
                  <button type="button" class="btn-gold btn-xs" data-hatch="${x.uid}" ${E.ready?"":"disabled"}>\u{1F423} \u7834\u6BBC</button>
                </div>
              </div>
            `)}else{let x=v.item,M=vt[x.animalId],E=pe.getAnimalProgress(x,t),b=pe.getByproductProgress(x,t),T=Math.round((E.boost||0)*100),I=M.favCrop?Lt[M.favCrop]:null;_.push(`
              <div class="ranch-cell occupied ${E.ready?"ready":""}">
                <div class="ranch-cell-top">
                  <span class="ranch-cell-name">${M.name}</span>
                  ${x.fedCount>0?`<span class="ranch-cell-boost">\u26A1${T}%</span>`:I&&!E.ready?`<span class="ranch-cell-fav" title="\u6700\u611B ${I.name}">\u{1F496}${Et(`crop_${I.id}`,I.icon,"xs")}</span>`:""}
                </div>
                <div class="ranch-cell-icon">${Et(`egg_${M.id}`,M.animalIcon,"plot")}</div>
                <div class="mini-bar"><span data-ani-bar="${x.uid}" style="width:${Math.round(E.pct*100)}%"></span></div>
                <small class="ranch-cell-rem" data-ani-rem="${x.uid}">${E.ready?"\u2728\u53EF\u52A0\u5DE5":Zt(E.remSec)}</small>
                ${b?`<div class="mini-bar"><span data-prod-bar="${x.uid}" style="width:${Math.round(b.pct*100)}%;background:#f59e0b;"></span></div>
                       <small class="ranch-cell-rem" data-prod-rem="${x.uid}">${b.ready?`\u2728${Et(b.byproduct.id,b.byproduct.icon,"xs")}\u53EF\u6536`:`${Et(b.byproduct.id,b.byproduct.icon,"xs")} ${Zt(b.remSec)}`}</small>`:""}
                <div class="ranch-cell-actions">
                  ${!E.ready&&x.fedCount===0?`<button type="button" class="btn-secondary btn-xs" data-feed="${x.uid}">\u{1F955}\u9935</button>`:""}
                  ${b?`<button type="button" class="btn-gold btn-xs" data-prod="${x.uid}" ${b.ready?"":"disabled"}>\u{1F9FA}\u6536</button>`:""}
                  ${E.ready?`<button type="button" class="btn-primary btn-xs" data-meat="${x.uid}">\u{1F4E6}\u52A0\u5DE5</button>`:""}
                </div>
              </div>
            `)}}else g<p?_.push('<div class="ranch-cell empty"><span>\u{1F43E}</span><small>\u7A7A\u6B04\u4F4D</small></div>'):_.push('<div class="ranch-cell locked"><span>\u{1F512}</span><small>\u672A\u64F4\u5EFA</small></div>');return`<div class="ranch-grid-3x3">${_.join("")}</div>`};e.innerHTML=`
      <div class="section-head">\u{1FABA} \u653E\u5165\u52D5\u7269\u86CB\u5B75\u5316</div>
      ${i?`<div class="subtabs" style="margin-bottom:8px;">
              <button type="button" class="subtab ${or===1?"active":""}" data-pen="1">\u{1F3E1} \u653E\u5165\u7B2C\u4E00\u7267\u5834 (${a}/${o})</button>
              <button type="button" class="subtab ${or===2?"active":""}" data-pen="2">\u{1F3E1}\u2728 \u653E\u5165\u7B2C\u4E8C\u7267\u5834 (${c}/${l})</button>
            </div>`:""}
      <div class="chip-row wrap">
        ${h.length>0?h.map(({a:u,count:p})=>`<button type="button" class="btn-secondary" data-incubate="${u.id}">${Et(`egg_${u.id}`,u.icon,"inline")} \u5B75\u5316 ${u.eggName}\uFF08\u6301\u6709 ${p}\uFF09</button>`).join(""):'<span class="muted">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u52D5\u7269\u86CB\uFF0C\u8ACB\u5230\u300C\u2693 \u78BC\u982D\u5546\u5E97\u300D\u8CFC\u8CB7\uFF01</span>'}
      </div>
      <div class="section-head">\u{1F3E1} \u7B2C\u4E00\u7267\u5834\uFF08${a}/${o}\uFF09${n?" \xB7 \u{1F31F}\u52A0\u901F35%":""}</div>
      ${d(1,o)}
      ${i?`<div class="section-head">\u{1F3E1}\u2728 \u7B2C\u4E8C\u7267\u5834\uFF08${c}/${l}\uFF09${r?" \xB7 \u{1F31F}\u52A0\u901F35%":""}</div>
             ${d(2,l)}`:""}
    `,e.querySelectorAll("[data-pen]").forEach(u=>{u.onclick=()=>{or=Number(u.dataset.pen),ws()}}),e.querySelectorAll("[data-incubate]").forEach(u=>{u.onclick=()=>pe.startIncubate(u.dataset.incubate,i?or:1)}),e.querySelectorAll("[data-hatch]").forEach(u=>{u.onclick=()=>pe.hatchEgg(u.dataset.hatch)}),e.querySelectorAll("[data-feed]").forEach(u=>{u.onclick=()=>Yp(u.dataset.feed)}),e.querySelectorAll("[data-prod]").forEach(u=>{u.onclick=()=>pe.collectByproduct(u.dataset.prod)}),e.querySelectorAll("[data-meat]").forEach(u=>{u.onclick=()=>pe.processAnimalToMeat(u.dataset.meat)})})}function Yp(s){let e=pe.camp.animals.find(h=>h.uid===s);if(!e||e.fedCount>0)return;let t=Date.now(),i=pe.getAnimalProgress(e,t);if(i.ready)return;let n=Object.values(Lt).filter(h=>pe.getTotalItemCount(`crop_${h.id}`)>0);if(n.length===0){pe.toast("\u{1F331} \u80CC\u5305\u8207\u5132\u7269\u7BB1\u90FD\u6C92\u6709\u8FB2\u4F5C\u7269\u53EF\u4EE5\u9935\u98DF\uFF0C\u5148\u6536\u6210\u4E00\u4E9B\u4F5C\u7269\u5427\uFF01");return}let r=vt[e.animalId],a=Math.max(0,(t-e.bornAt)/1e3);Se("feedPromptTitle").textContent=`\u{1F955} \u9935\u98DF ${r.animalIcon} ${r.name}`;let o=Se("feedPromptBody"),c=r.favCrop?Lt[r.favCrop]:null;o.innerHTML=`
    <div class="panel-tip">
      \u8ACB\u9078\u64C7\u8981\u9935\u98DF\u7684\u8FB2\u4F5C\u7269\uFF01${c?`<b>${Et(`egg_${r.id}`,r.animalIcon,"xs")} ${r.name} \u6700\u611B ${Et(`crop_${c.id}`,c.icon,"xs")} ${c.name}</b>\uFF08\u52A0\u901F\u6548\u679C <b>1.5 \u500D</b>\uFF09`:"\u4F5C\u7269\u50F9\u503C\u8D8A\u9AD8\uFF0C\u52D5\u7269\u6210\u9577\u901F\u5EA6\u63D0\u5347\u8D8A\u591A"}\uFF08\u76EE\u524D\u5269\u9918 <b>${Zt(i.remSec)}</b>\uFF09\u3002
    </div>
    <div class="card-list">
      ${n.map(h=>{let d=pe.getTotalItemCount(`crop_${h.id}`),u=r.favCrop===h.id,p=u?Math.min(.9,(h.feedBoost||0)*1.5):h.feedBoost||0,m=Math.round(p*100),y=(e.pen===2?pe.hasNursery2():pe.hasNursery())?.65:1,f=r.growSec*y*Math.max(.1,1-p),_=Math.max(0,f-a),g=_<=0?"\u2728 \u7ACB\u5373\u9577\u5927\uFF01":`\u5269\u9918 ${Zt(_)}`;return`
            <div class="item-row">
              <div>
                <b>${Et(`crop_${h.id}`,h.icon,"inline")} ${h.name}</b> ${u?'<span class="tag-boost">\u{1F496} \u6700\u611B x1.5</span>':""} <span class="muted">\u5EAB\u5B58 x${d} \xB7 \u50F9\u503C \u{1F4B0}${h.sellPrice}</span>
                <div class="recipe-desc"><span class="tag-boost">\u26A1 \u6210\u9577\u52A0\u901F ${m}%</span> \xB7 \u9935\u98DF\u5F8C ${g}</div>
              </div>
              <button type="button" class="btn-gold btn-sm" data-feed-crop="${h.id}">\u9935\u98DF ${Et(`crop_${h.id}`,h.icon,"xs")}</button>
            </div>
          `}).join("")}
    </div>
    <div class="feed-prompt-actions">
      <button type="button" id="feedPromptCancel" class="btn-secondary btn-sm">\u53D6\u6D88</button>
    </div>
  `,o.querySelectorAll("[data-feed-crop]").forEach(h=>{h.onclick=()=>{pe.feedAnimal(s,h.dataset.feedCrop),Bn()}});let l=Se("feedPromptCancel");l&&(l.onclick=Bn),Se("feedPromptBackdrop").classList.add("active")}var Nn={},Di=(s,e=99)=>Math.max(1,Math.min(e,Nn[s]||1)),Mi=s=>Number(s||0).toLocaleString("en-US");function Zp(){On("merchant",()=>`\u2693 \u78BC\u982D\u5546\u5E97 \xB7 \u{1F4B0} ${Mi(pe.coins)}`,()=>{let s=Se("modalBody"),e="",t=[...Object.values(vt).map(a=>({id:`egg_${a.id}`,icon:a.icon,name:a.eggName,price:a.eggPrice,desc:`\u5B75 ${Zt(a.hatchSec*(pe.hasNursery()?.65:1))} \xB7 \u7522 ${a.meatName}`})),...Object.values(Lt).map(a=>({id:`seed_${a.id}`,icon:a.icon,name:a.seedName,price:a.seedPrice,desc:`\u719F\u6210 ${Zt(a.growSec)} \xB7 \u8CE3 \u{1F4B0}${Mi(pe.getSellPriceWithBuff(a.sellPrice))}`}))],i=Object.entries(pe.camp.bag).filter(([a,o])=>o>0&&Ke[a]&&Ke[a].sellPrice>0).map(([a,o])=>({id:a,icon:Ke[a].icon,name:Ke[a].name,price:pe.getSellPriceWithBuff(Ke[a].sellPrice),maxQty:o}));if(un==="buy")e=`
        <div class="shop-card-grid">
          ${t.map(a=>{let o=Di(a.id,99),c=a.price*o,l=pe.coins>=c;return`
                <div class="shop-card">
                  <div class="card-top-badges">
                    <span class="badge-price">${a.price===0?"\u514D\u8CBB":`\u{1F4B0} ${Mi(a.price)}`}</span>
                  </div>
                  <div class="card-mid">
                    <div class="card-icon">${Et(a.id,a.icon)}</div>
                    <div class="card-name">${a.name}</div>
                    <div class="card-sub">${a.desc}</div>
                  </div>
                  <div class="card-qty-row">
                    <button type="button" class="qty-btn" data-cminus="${a.id}" data-hold="1" aria-label="\u6E1B\u5C11\u6578\u91CF">\uFF0D</button>
                    <span class="qty-val" data-cqval="${a.id}">${o}</span>
                    <button type="button" class="qty-btn" data-cplus="${a.id}" data-hold="1" aria-label="\u589E\u52A0\u6578\u91CF">\uFF0B</button>
                  </div>
                  <div class="card-actions">
                    <button type="button" class="btn-act btn-buy" data-cbuy="${a.id}" ${l?"":"disabled"}>\u8CFC\u8CB7 ${c===0?"\u514D\u8CBB":`\u{1F4B0}${Mi(c)}`}</button>
                  </div>
                </div>
              `}).join("")}
        </div>
      `;else if(un==="sell"){let a=i.reduce((o,c)=>o+c.price*c.maxQty,0);e=`
        <div class="action-bar">
          <button type="button" class="btn-gold full" id="btnSellAll" ${a>0?"":"disabled"}>\u{1F4B0} \u4E00\u9375\u8CE3\u51FA\u5168\u90E8\uFF08\u5171 +${Mi(a)} \u5E63\uFF09</button>
        </div>
        ${i.length===0?'<div class="muted" style="padding:18px 8px;text-align:center;">\u80CC\u5305\u76EE\u524D\u6C92\u6709\u53EF\u8CA9\u552E\u7684\u6210\u54C1\uFF0C\u5148\u53BB\u7A2E\u83DC\u3001\u990A\u52D5\u7269\u6216\u71DF\u706B\u6599\u7406\u5427\uFF01</div>':`
              <div class="shop-card-grid">
                ${i.map(o=>{let c=Di(o.id,o.maxQty),l=o.price*c,h=o.price*o.maxQty;return`
                      <div class="shop-card">
                        <div class="card-top-badges">
                          <span class="badge-own">\u6301\u6709 x${o.maxQty}</span>
                          <span class="badge-price">\u{1F4B0} ${Mi(o.price)}</span>
                        </div>
                        <div class="card-mid">
                          <div class="card-icon">${Et(o.id,o.icon)}</div>
                          <div class="card-name">${o.name}</div>
                        </div>
                        <div class="card-qty-row">
                          <button type="button" class="qty-btn" data-cminus="${o.id}" data-hold="1" aria-label="\u6E1B\u5C11\u6578\u91CF">\uFF0D</button>
                          <span class="qty-val" data-cqval="${o.id}">${c}</span>
                          <button type="button" class="qty-btn" data-cplus="${o.id}" data-hold="1" aria-label="\u589E\u52A0\u6578\u91CF">\uFF0B</button>
                        </div>
                        <div class="card-actions">
                          <button type="button" class="btn-act btn-sell" data-csell="${o.id}">\u8CA9\u552E +${Mi(l)}</button>
                          <button type="button" class="btn-act btn-sell-all" data-csellall="${o.id}">\u5168\u8CE3 +${Mi(h)}</button>
                        </div>
                      </div>
                    `}).join("")}
              </div>
            `}
      `}else e=`
        <div class="card-list">
          ${jl.map(a=>{let o=a.steps.map(v=>qi.find(x=>x.id===v)).filter(Boolean),c=o.filter(v=>pe.hasUpgrade(v.id)).length,l=o.length,h=o.find(v=>!pe.hasUpgrade(v.id))||null,d=c>0?o[c-1]:null,u=l>1,p=h||d,y=(h&&h.requires?Array.isArray(h.requires)?h.requires:[h.requires]:[]).filter(v=>!pe.hasUpgrade(v)),f=y.length>0,_=y.map(v=>qi.find(x=>x.id===v)?.name||v).join("\u3001"),g=Math.round(c/Math.max(1,l)*100);return`
              <div class="item-row">
                <div style="flex:1;min-width:0;">
                  <b>${p?p.icon:a.icon} ${u?a.name:p.name}</b>
                  ${u?`<span class="tag-boost">Lv.${c}/${l}</span>`:""}
                  ${u&&h?`<div class="recipe-desc">\u4E0B\u4E00\u968E\uFF1A<b>${h.name}</b></div>`:""}
                  ${u&&!h&&d?`<div class="recipe-desc">\u5DF2\u9054\u6210\u6700\u9AD8\u968E\uFF1A<b>${d.name}</b></div>`:""}
                  ${f?`<div class="recipe-desc" style="color:#fca5a5;">\u{1F512} \u9700\u524D\u7F6E\uFF1A${_}</div>`:""}
                  <small>${p?p.desc:""}</small>
                  ${u?`<div class="mini-bar" style="margin-top:5px;"><span style="width:${g}%"></span></div>`:""}
                </div>
                <button type="button" class="${h?"btn-gold":"btn-secondary"} btn-sm" ${h?`data-up="${h.id}"`:""} ${!h||f?"disabled":""}>
                  ${h?f?"\u{1F512} \u672A\u89E3\u9396":`\u{1F4B0} ${Mi(h.price)}`:u?"\u2705 \u5DF2\u6EFF\u7D1A":"\u2705 \u5DF2\u5B8C\u6210"}
                </button>
              </div>
            `}).join("")}
        </div>
      `;s.innerHTML=`
      <div class="subtabs">
        <button type="button" class="subtab ${un==="buy"?"active":""}" data-mtab="buy">\u8CFC\u8CB7</button>
        <button type="button" class="subtab ${un==="sell"?"active":""}" data-mtab="sell">\u8CA9\u552E</button>
        <button type="button" class="subtab ${un==="upgrades"?"active":""}" data-mtab="upgrades">\u5347\u7D1A</button>
      </div>
      ${e}
    `,s.querySelectorAll("[data-mtab]").forEach(a=>{a.onclick=()=>{un=a.dataset.mtab,ws()}});let n=(a,o)=>{if(!a)return;let c=null,l=null,h=()=>{clearTimeout(c),clearInterval(l),c=null,l=null,window._activeShopHoldStop===h&&(window._activeShopHoldStop=null)};a.addEventListener("pointerdown",d=>{d.pointerType==="mouse"&&d.button!==0||(d.preventDefault(),window._activeShopHoldStop&&window._activeShopHoldStop(),window._activeShopHoldStop=h,o(),c=setTimeout(()=>{l=setInterval(()=>{if(!a.isConnected){h();return}o()},80)},420))}),["pointerup","pointercancel","pointerleave"].forEach(d=>a.addEventListener(d,h))};if(!window._shopHoldListenersBound){window._shopHoldListenersBound=!0;let a=()=>{window._activeShopHoldStop&&window._activeShopHoldStop()};window.addEventListener("pointerup",a,!0),window.addEventListener("pointercancel",a,!0),window.addEventListener("blur",a),document.addEventListener("visibilitychange",a)}un==="buy"?t.forEach(a=>{let o=s.querySelector(`[data-cminus="${a.id}"]`),c=s.querySelector(`[data-cplus="${a.id}"]`),l=s.querySelector(`[data-cbuy="${a.id}"]`),h=s.querySelector(`[data-cqval="${a.id}"]`),d=()=>{let u=Di(a.id,99),p=a.price*u;h&&(h.textContent=String(u)),l&&(l.textContent=`\u8CFC\u8CB7 ${p===0?"\u514D\u8CBB":`\u{1F4B0}${Mi(p)}`}`,l.disabled=pe.coins<p)};n(o,()=>{Nn[a.id]=Math.max(1,Di(a.id,99)-1),d()}),n(c,()=>{Nn[a.id]=Math.min(99,Di(a.id,99)+1),d()}),l&&(l.onclick=()=>pe.buyItem(a.id,Di(a.id,99)))}):un==="sell"&&i.forEach(a=>{let o=s.querySelector(`[data-cminus="${a.id}"]`),c=s.querySelector(`[data-cplus="${a.id}"]`),l=s.querySelector(`[data-csell="${a.id}"]`),h=s.querySelector(`[data-csellall="${a.id}"]`),d=s.querySelector(`[data-cqval="${a.id}"]`),u=()=>{let p=Di(a.id,a.maxQty);d&&(d.textContent=String(p)),l&&(l.textContent=`\u8CA9\u552E +${Mi(a.price*p)}`)};n(o,()=>{Nn[a.id]=Math.max(1,Di(a.id,a.maxQty)-1),u()}),n(c,()=>{Nn[a.id]=Math.min(a.maxQty,Di(a.id,a.maxQty)+1),u()}),l&&(l.onclick=()=>{let p=Di(a.id,a.maxQty);Nn[a.id]=1,pe.sellItem(a.id,p)}),h&&(h.onclick=()=>{Nn[a.id]=1,pe.sellItem(a.id,a.maxQty)})});let r=Se("btnSellAll");r&&(r.onclick=()=>pe.sellAllProduce()),s.querySelectorAll("[data-up]").forEach(a=>{a.onclick=()=>pe.buyUpgrade(a.dataset.up)})})}function ld(){On("chest",()=>`\u{1F4E6} \u5E33\u7BF7\u5132\u7269\u7BB1\uFF08${pe.getTotalChestCount()} / ${pe.getChestCapacity()}\uFF09`,()=>{let s=Se("modalBody"),e=Object.entries(pe.camp.bag).filter(([a,o])=>o>0&&Ke[a]),t=Object.entries(pe.camp.chest).filter(([a,o])=>o>0&&Ke[a]),i=pe.getTentAccumulatedIncome();s.innerHTML=`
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
            ${e.length===0?'<div class="muted">\u80CC\u5305\u7A7A\u7A7A\u7684</div>':e.map(([a,o])=>`<div class="item-row"><span>${Et(a,Ke[a].icon,"sm")} ${Ke[a].name} x${o}</span><button type="button" class="btn-secondary btn-sm" data-put="${a}">\u5B58\u5165 \u2192</button></div>`).join("")}
          </div>
        </div>
        <div>
          <div class="section-head">\u{1F4E6} \u5132\u7269\u7BB1\uFF08\u9EDE\u64CA\u53D6\u51FA\uFF09</div>
          <div class="card-list">
            ${t.length===0?'<div class="muted">\u5132\u7269\u7BB1\u76EE\u524D\u6C92\u6709\u7269\u54C1</div>':t.map(([a,o])=>`<div class="item-row"><span>${Et(a,Ke[a].icon,"sm")} ${Ke[a].name} x${o}</span><button type="button" class="btn-primary btn-sm" data-take="${a}">\u2190 \u53D6\u51FA</button></div>`).join("")}
          </div>
        </div>
      </div>
    `;let n=Se("btnEnterTentDecor");n&&(n.onclick=()=>{cr(),ut&&ut.setMode("tent")});let r=Se("btnClaimTentIncome");r&&(r.onclick=()=>pe.claimTentIncome()),s.querySelectorAll("[data-put]").forEach(a=>{a.onclick=()=>pe.moveToChest(a.dataset.put,1)}),s.querySelectorAll("[data-take]").forEach(a=>{a.onclick=()=>pe.takeFromChest(a.dataset.take,1)})})}function Jp(){On("bag","\u{1F392} \u96A8\u8EAB\u80CC\u5305\u8207\u7D71\u8A08",()=>{let s=Se("modalBody"),e=Object.entries(pe.camp.bag).filter(([i,n])=>n>0&&Ke[i]),t=pe.camp.stats;s.innerHTML=`
      <div class="stats-strip">
        <span>\u{1F4B0} \u7D2F\u8A08\u8CFA\u53D6 <b>${t.totalEarned}</b> \u5E63</span>
        <span>\u{1F33E} \u6536\u6210 <b>${t.harvestedCrops}</b></span>
        <span>\u{1F373} \u6599\u7406 <b>${t.cookedDishes}</b></span>
        <span>\u{1F43E} \u990A\u6B96 <b>${t.raisedAnimals}</b></span>
      </div>
      <div class="card-list">
        ${e.length===0?'<div class="muted">\u80CC\u5305\u76EE\u524D\u7A7A\u7A7A\u7684\uFF0C\u53BB\u8FB2\u5730\u7A2E\u514D\u8CBB\u5730\u74DC\u5427\uFF01</div>':e.map(([i,n])=>`<div class="item-row"><span>${Et(i,Ke[i].icon,"sm")} <b>${Ke[i].name}</b> x${n}</span><span class="muted">${Ke[i].sellPrice>0?`\u53EF\u8CE3 \u{1F4B0}${Ke[i].sellPrice}/\u500B`:"\u6750\u6599\uFF0F\u6D88\u8017\u54C1"}</span></div>`).join("")}
      </div>
    `})}function Kp(){On("airship","\u{1F388} \u98DB\u8247\u78BC\u982D\u30FB\u9EDE\u64CA\u6982\u5FF5\u5716\u642D\u4E58\u98DB\u8247",()=>{let s=Se("modalBody"),e=[{floor:"1F",name:"\u6C42\u751F\u71DF\u5730",img:"assets/camp_1f.jpg",current:!0},{floor:"2F",name:"\u6D6E\u7A7A\u62C9\u5BC6\u5CF6",img:"assets/rummikub_2f.jpg",current:!1},{floor:"3F",name:"\u9F8D\u9580\u7AF6\u6280\u5CF6",img:"assets/dragongate_3f.jpg",current:!1},{floor:"4F",name:"\u8FF7\u9727\u6578\u7368\u53E4\u5CF6",img:"assets/sudoku_4f.jpg",current:!1}];s.innerHTML=`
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
    `,s.querySelectorAll("[data-fly]").forEach(t=>{t.onclick=()=>{let i=t.getAttribute("data-fly");if(cr(),i==="1F"){pn("\u4F60\u76EE\u524D\u5C31\u5728\u6C42\u751F\u71DF\u5730\u56C9\uFF01");return}pe.flyToFloor(i)}})})}function Qp(s){s==="tent"?ld():s==="farm"?Xp():s==="campfire"?$p():s==="animals"?qp():s==="merchant"?Zp():s==="airship"&&Kp()}window.addEventListener("DOMContentLoaded",()=>{ut=new ka(Se("campCanvas"),Se("worldLabels"),pe,{onZoneInteract:Qp,onTentObjectClick:d=>{d==="chest"&&ld()},onBuildSelect:d=>{let u=Se("campBuildSelBar"),p=Se("campBuildSelTitle"),m=Se("btnBuildRotate"),y=Se("btnBuildChop"),f=Se("campBuildRotSlider"),_=Se("campBuildRotDeg");u&&u.classList.toggle("show",!!d),m&&m.classList.toggle("show",!!d),y&&(y.style.display=d&&d.isTree?"":"none"),p&&(p.textContent=d?d.label:""),d&&(f&&(f.value=String(d.rotDeg||0)),_&&(_.textContent=`${d.rotDeg||0}\xB0`))}}),ad(),setTimeout(()=>{["assets/camp_1f.jpg","assets/rummikub_2f.jpg","assets/dragongate_3f.jpg","assets/sudoku_4f.jpg"].forEach(d=>{let u=new Image;u.decoding="async",u.src=d,typeof u.decode=="function"&&u.decode().catch(()=>{})})},500);let s=()=>{let d=Se("btnBuildRestoreTrees");d&&ut&&(d.style.display=ut.hasRemovedTrees()?"":"none")},e=d=>{let u=Se("campBuildRotSlider"),p=Se("campBuildRotDeg");u&&document.activeElement!==u&&(u.value=String(d)),p&&(p.textContent=`${d}\xB0`)};Se("btnBuildMode").onclick=()=>{cr(),document.body.classList.add("in-build"),Se("campBuildOverlay").classList.add("show"),ut.setBuildMode(!0),s(),pn("\u{1F6E0}\uFE0F \u9032\u5165\u5EFA\u9020\u6A21\u5F0F\uFF1A\u9EDE\u9078\u8A2D\u65BD\u6216\u6A39\u6728\u5373\u53EF\u79FB\u52D5\u3001\u65CB\u8F49\u6216\u780D\u9664")},Se("btnBuildDone").onclick=()=>{ut.setBuildMode(!1),document.body.classList.remove("in-build"),Se("campBuildOverlay").classList.remove("show"),pn("\u2705 \u5DF2\u5B8C\u6210\u71DF\u5730\u64FA\u8A2D")},Se("btnBuildRestoreTrees").onclick=()=>{ut.restoreRemovedTrees(),s()},Se("btnBuildReset").onclick=()=>{ut.resetCampLayout(),s()},Se("btnBuildRotate").onclick=()=>e(ut.rotateSelectedBuildItem()),Se("btnBuildRotateBar").onclick=()=>e(ut.rotateSelectedBuildItem());let t=Se("campBuildRotSlider");t&&(t.addEventListener("pointerdown",d=>d.stopPropagation()),t.addEventListener("input",()=>e(ut.setSelectedBuildRotationDeg(t.value,!1))),t.addEventListener("change",()=>e(ut.setSelectedBuildRotationDeg(t.value,!0)))),Se("btnBuildChop").onclick=()=>{ut.removeSelectedBuildItem(),s()},Se("btnBuildDeselect").onclick=()=>ut.selectBuildItem(null);let i=Se("btnToggleCamMode"),n=Se("controlHint");i&&(i.onclick=()=>{let d=ut.camGestureMode==="rotate"?"pan":"rotate";ut.setCamGestureMode(d);let u=d==="rotate";i.textContent=u?"\u{1F3A5} \u65CB\u8F49\u4E2D":"\u{1F590}\uFE0F \u5E73\u79FB\u4E2D",i.classList.toggle("active",u),n&&(n.textContent=u?"\u55AE\u6307\u65CB\u8F49\u8996\u89D2 (0\xB0~90\xB0) \xB7 \u96D9\u6307\u7E2E\u653E\u8207\u5E73\u79FB \xB7 \u9EDE\u64CA\u8A2D\u5099\u4E92\u52D5":"\u55AE\u6307\u5E73\u79FB\u5730\u5716 \xB7 \u96D9\u6307\u7E2E\u653E\u8207\u65CB\u8F49 \xB7 \u9EDE\u64CA\u8A2D\u5099\u4E92\u52D5")});let r=Se("btnResetCam");r&&(r.onclick=()=>{ut.resetCampCamera(),pn("\u{1F9ED} \u8996\u89D2\u5DF2\u56DE\u6B63")}),Se("btnOpenAccount").onclick=()=>pe.openHubModal("player"),Se("btnDailyClaim").onclick=()=>pe.claimDaily(),Se("btnReliefClaim").onclick=()=>pe.claimRelief(),Se("btnOpenFriends").onclick=()=>pe.openHubModal("friends"),Se("btnOpenRadar").onclick=()=>pe.openHubModal("radar"),Se("btnOpenBag").onclick=()=>Jp(),Se("modalClose").onclick=cr;let a=!1;Se("modalBackdrop").addEventListener("pointerdown",d=>{a=d.target===Se("modalBackdrop")}),Se("modalBackdrop").addEventListener("click",d=>{a&&d.target===Se("modalBackdrop")&&Date.now()-od>250&&cr(),a=!1}),Se("feedPromptClose").onclick=Bn;let o=!1;Se("feedPromptBackdrop").addEventListener("pointerdown",d=>{o=d.target===Se("feedPromptBackdrop")}),Se("feedPromptBackdrop").addEventListener("click",d=>{o&&d.target===Se("feedPromptBackdrop")&&Bn(),o=!1});let c=d=>{if(!d)return;let u=null;d._suppressNativeClickUntil=0,d.addEventListener("pointerdown",p=>{if(p.pointerType==="mouse"&&p.button!==0)return;let m=p.target&&p.target.closest?p.target.closest("button:not(:disabled)"):null;if(!m||m.dataset.hold||!d.contains(m)){u=null;return}u={id:p.pointerId,x:p.clientX,y:p.clientY,at:Date.now()}}),d.addEventListener("pointercancel",()=>{u=null}),d.addEventListener("pointerup",p=>{if(!u||u.id!==p.pointerId)return;let m=p.clientX-u.x,y=p.clientY-u.y,f=Date.now()-u.at;if(u=null,Math.hypot(m,y)>14||f>600)return;let _=document.elementFromPoint(p.clientX,p.clientY)||p.target,g=_&&_.closest?_.closest("button:not(:disabled)"):null;!g||!d.contains(g)||(d._suppressNativeClickUntil=Date.now()+350,g.click())}),d.addEventListener("click",p=>{p.isTrusted&&Date.now()<(d._suppressNativeClickUntil||0)&&(p.preventDefault(),p.stopImmediatePropagation(),d._suppressNativeClickUntil=0)},!0)};c(Se("modalBody")),c(Se("feedPromptBody"));let l=0;pe.onChange(()=>{ad(),ut&&(ut.applySkyMode(pe.skyMode),l||(l=requestAnimationFrame(()=>{l=0,ut&&ut.syncFromState()}))),ws()});let h="";setInterval(()=>{let d=Date.now(),u=pe.camp.plots.filter(_=>pe.isPlotUnlocked(_.index)&&_.cropId&&pe.getPlotProgress(_,d).state==="ready").map(_=>_.index),p=pe.camp.incubators.filter(_=>pe.getEggProgress(_,d).ready).map(_=>_.uid),m=pe.camp.animals.filter(_=>pe.getAnimalProgress(_,d).ready).map(_=>_.uid),y=pe.camp.animals.filter(_=>pe.getByproductProgress(_,d)?.ready).map(_=>_.uid),f=`${u.join(",")}|${p.join(",")}|${m.join(",")}|${y.join(",")}`;if(f!==h&&(h=f,ut&&ut.syncFromState(),si&&["farm","animals"].includes(si.type))){ws();return}if(si&&si.type==="farm")for(let _=0;_<24;_++){if(!pe.isPlotUnlocked(_))continue;let g=pe.camp.plots[_];if(!g||!g.cropId)continue;let v=pe.getPlotProgress(g,d),x=document.querySelector(`[data-plot-bar="${_}"]`),M=document.querySelector(`[data-plot-rem="${_}"]`);x&&(x.style.width=`${Math.round(v.pct*100)}%`),M&&(M.textContent=Zt(v.remSec))}else si&&si.type==="animals"&&(pe.camp.incubators.forEach(_=>{let g=pe.getEggProgress(_,d),v=document.querySelector(`[data-egg-bar="${_.uid}"]`),x=document.querySelector(`[data-egg-rem="${_.uid}"]`);v&&(v.style.width=`${Math.round(g.pct*100)}%`),x&&!g.ready&&(x.textContent=Zt(g.remSec))}),pe.camp.animals.forEach(_=>{let g=pe.getAnimalProgress(_,d),v=document.querySelector(`[data-ani-bar="${_.uid}"]`),x=document.querySelector(`[data-ani-rem="${_.uid}"]`);v&&(v.style.width=`${Math.round(g.pct*100)}%`),x&&!g.ready&&(x.textContent=Zt(g.remSec));let M=pe.getByproductProgress(_,d);if(M){let E=document.querySelector(`[data-prod-bar="${_.uid}"]`),b=document.querySelector(`[data-prod-rem="${_.uid}"]`);E&&(E.style.width=`${Math.round(M.pct*100)}%`),b&&!M.ready&&(b.innerHTML=`${Et(M.byproduct.id,M.byproduct.icon,"xs")} ${Zt(M.remSec)}`)}}))},1e3)});})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
