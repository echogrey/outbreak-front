(()=>{var hn=[{name:"北境联军",title:"钢铁防线",code:"NORTHCOM",color:"#ffb449",res:"合金",power:"电力",intro:"护送矿车，修建火力据点。让步兵标出目标，再由自行炮隔岸轰击。",passive:"履带车辆减伤 18%，维修站自动修复装甲。"},{name:"零号研究所",title:"静默协议",code:"HELIOS",color:"#68eafa",res:"算力",power:"电网",intro:"接通晶脉，布设折射阵列。先瘫痪对手，再放出无人机猎杀。",passive:"供能充足时全军获得再生护盾，富余电量提升采集效率。"},{name:"感染军团",title:"血潮苏醒",code:"MYCELIUM",color:"#ff755d",res:"生质",power:"突触",intro:"向矿脉生长，在菌毯上快速恢复。用孢子感染敌兵，撕开防线。",passive:"杀敌回收生质，带疫人形死亡时转化为撕咬者。"}],sn={};function it(n,e,t,i,s,r,o={}){sn[n]={key:n,name:e,damage:t,range:i,interval:s,style:r,...o}}it("rifle","突击步枪",13,6,.56,"bullet",{aa:!0,soft:1.5});it("mg","并联机枪",10,7.3,.24,"bullet",{aa:!0,soft:1.7});it("rocket","反甲导弹",77,9,2.55,"missile",{aa:!0,speed:13,hard:1.6});it("flame","燃烧喷枪",14,4,.34,"fire",{burn:3,splash:1.5,soft:1.5});it("sniper","重型狙击枪",97,12,2.4,"bullet",{soft:2.1,mark:6});it("shell","滑膛炮",92,8.7,2.15,"shell",{hard:1.42,speed:21,splash:1.15});it("how","榴弹炮",172,16.6,4.5,"lob",{min:4.5,speed:8,splash:3,structure:1.6});it("flak","破片防空炮",34,11,.5,"shell",{airOnly:!0,splash:2});it("bomb","集束航弹",125,5,3,"lob",{splash:2.9,speed:14,burn:3});it("torp","电动鱼雷",140,10,2.5,"missile",{waterOnly:!0,hard:1.6,speed:10});it("rail","贯穿轨道炮",164,11.5,3,"rail",{pierce:4,hard:1.3});it("pulse","离子束",18,6.8,.72,"laser",{aa:!0});it("volt","跳弧线圈",44,7.2,1.6,"arc",{chain:3,aa:!0});it("ice","低温投射器",21,8.4,1.2,"ice",{slow:3.5,splash:2.3,aa:!0});it("emp","失能脉冲",55,10.2,3.7,"arc",{emp:2.4,splash:2.6,aa:!0});it("cut","切割光矛",34,8.6,.58,"laser",{structure:1.4,hard:1.5});it("swarm","微型蜂群",42,9,1.05,"missile",{speed:12,aa:!0});it("orb","引力坍缩弹",111,15,4.2,"lob",{pull:2.6,speed:8,splash:3.3,min:3});it("ray","聚焦光柱",109,12,1.8,"laser",{aa:!0});it("hack","神经劫持",28,7.8,3.1,"arc",{steal:!0});it("claw","感染撕咬",20,.52,.65,"bite",{virus:5});it("maul","裂甲重击",81,.88,1.4,"bite",{splash:1.45,structure:1.6});it("spit","腐蚀胆汁",28,7.7,1.35,"acid",{acid:6,speed:11,aa:!0});it("toxin","疫源孢子",34,10.2,2.5,"acid",{splash:2.5,virus:8,burn:5,speed:9,aa:!0});it("suicide","囊爆",240,.7,1,"fire",{splash:3.2,boom:!0});it("siphon","血液虹吸",32,6.2,.83,"drain",{heal:.75,aa:!0});it("spike","骨刺齐射",15,8,.38,"spike",{aa:!0,hard:1.5});it("bile","菌核抛射",111,15,3.7,"lob",{splash:2.7,speed:8,acid:6,brood:!0});it("talon","俯冲利爪",50,1.3,.96,"bite",{aa:!0,virus:5});it("crush","震地践踏",98,1.4,1.5,"bite",{splash:2.4,slow:2});var Ne={},kr=[[],[],[]];function Lu(n,e,t,i,s,r,o,a,c){let l=n+e,h={side:n,id:l,key:e,name:t,cost:i,time:s,hp:r,rad:o,needs:a?a.split(" "):[],speed:0,guns:[],...c};Ne[l]=h,kr[n].push(h)}function gn(n,e,t,i,s,r,o,a,c,l={}){e.split(" ").forEach((h,p)=>Lu(p,n,h,t,i,s,r,o,{house:!0,power:a,role:c.split("|")[p]||c,...l}))}gn("hq","战地指挥部 中央智核 始祖母巢",0,0,3300,2.45,"",40,"基地核心 · 部署建筑",{guns:["rifle"],slots:4});gn("grid","燃气轮机 聚变反应堆 神经节",190,8,670,1.34,"hq",65,"为设施提供 65 点供能");gn("mine","冶炼厂 光子采集站 消化囊",340,12,1050,1.72,"grid",-10,"附赠一辆矿车，可缩短运输线|连接 13 格内晶脉，富余电量越高采集越快|从 13 格内晶脉吸收生质，延展菌毯");gn("camp","步兵营 合成人中心 孵化池",240,9,900,1.55,"hq",-5,"训练步兵与支援单位");gn("stock","补给仓 内存塔 育卵囊",140,6,620,1.16,"camp",0,"人口上限 +14");gn("plant","装甲车间 机体打印厂 变异茧房",490,16,1300,1.96,"mine camp",-18,"生产地面重型单位");gn("tech","弹道中心 量子实验室 基因树",520,19,1120,1.63,"plant",-22,"解锁进阶武器、改造与战略设施");gn("air","航空基地 无人机港 翼巢",540,17,1080,2,"plant grid",-16,"生产跨地形空军");gn("dock","海防船坞 潜航港 深渊裂口",390,14,1200,1.72,"mine",-10,"岸边建造 · 生产水面及两栖单位");gn("tower","重机枪堡 电弧哨塔 脊刺塔",220,9,780,1,"camp",-6,"克制步兵 · 可对空|连锁放电 · 可对空|高速骨刺 · 可对空",{group:"def"});gn("fort","导弹阵地 棱镜塔 毒雾腺",425,14,940,1.16,"plant",-13,"反装甲与防空|远射程能量束|感染、灼烧与范围伤害",{group:"def"});gn("wall","防爆路障 合金屏障 骨质棘墙",40,2,870,.63,"hq",0,"封锁地面通道",{group:"def"});gn("support","维修站 折射阵列 菌毯中枢",320,12,760,1.38,"mine camp",-10,"修复附近载具|周围友军承伤降低 30%|拓展生长区域并强化回复",{group:"def"});gn("ultimate","天穹发射井 奇点引擎 灾变之心",1100,34,1760,2.1,"tech air",-42,"解锁轨道轰炸|解锁时空裂隙|解锁天降虫群");for(let[n,e]of[["mg","rocket","mg"],["volt","ray","pulse"],["spike","toxin","spit"]].entries())["tower","fort","hq"].forEach((t,i)=>Ne[n+t].guns=[e[i]]);function Ge(n,e,t,i,s,r,o,a,c,l,h,p={}){let[f,...u]=i.split(" ");Lu(n,e,t,s,r,o,a,i,{speed:c,guns:l?l.split(" "):[],role:h,factory:f,pop:a<.5?1:a>.92?4:2,body:f==="camp"?"inf":"armor",...p})}var Fi={fly:!0,body:"air"},vc={boat:!0},zr={amph:!0};Ge(0,"truck","履带矿车","mine",240,10,390,.79,3.1,"","拖运晶矿 · 自动往返",{miner:!0,pop:1});Ge(0,"inf","步枪兵","camp",65,3,97,.32,3.25,"rifle","反步兵，能攻击低空目标");Ge(0,"at","猎车兵","camp",135,6,104,.36,2.8,"rocket","追踪导弹克制装甲与空军");Ge(0,"med","战地医生","camp",125,5,100,.34,3.6,"","救护身边步兵",{medic:!0});Ge(0,"fire","焚风小队","camp plant",155,6,170,.42,3.1,"flame","扇区灼烧，克制集群");Ge(0,"spot","侦察狙击手","camp tech",220,8,105,.34,3.35,"sniper","标记敌人使其承伤提高",{stealth:!0,vision:17});Ge(0,"apc","山猫装甲车","plant",210,8,310,.77,5.1,"mg","高速侦察 · 运载四名步兵",{slots:4,vision:15});Ge(0,"tank","砾岩坦克","plant",355,12,690,.93,2.9,"shell","重装突击，部署后射程提升");Ge(0,"arty","长弓自行炮","plant tech",405,14,265,.87,2.6,"how","远程攻城 · 近身盲区");Ge(0,"aa","隼式防空车","plant",265,10,330,.76,4.2,"flak rifle","拦截空中集群");Ge(0,"heavy","堡垒歼击车","plant tech support",635,20,1020,1.1,2.15,"rail mg","穿透装甲与后排单位");Ge(0,"heli","鹞式武直","air",315,12,260,.74,6.4,"rocket mg","机炮与反甲导弹",Fi);Ge(0,"jet","夜隼轰炸机","air tech",490,16,340,.92,7.9,"bomb","高爆集束航弹",Fi);Ge(0,"barge","登陆突击艇","dock",275,9,440,.9,4.2,"mg","两栖运输 · 六个舱位",{...zr,slots:6});Ge(0,"ship","远征巡洋舰","dock tech",540,19,890,1.1,3.8,"how flak torp","远程对岸压制和防空",vc);Ge(1,"inf","脉冲卫士","camp",85,4,82,.32,3.45,"pulse","快速脉冲 · 兼顾对空");Ge(1,"frost","霜线专员","camp",130,5,102,.35,3.15,"ice","范围减速");Ge(1,"mechanic","修复师","camp",125,6,115,.34,3.4,"","纳米修复机械部队",{repair:!0});Ge(1,"hack","接驳者","camp tech",285,10,115,.37,3.4,"hack","夺取残血非建筑单位",{stealth:!0});Ge(1,"volt","电刑卫队","camp plant",165,7,135,.41,2.9,"volt","跳弧杀伤密集步兵");Ge(1,"skate","浮游斥候","plant",165,6,172,.63,6.4,"pulse","探测隐形 · 跨水侦察",{...zr,vision:18});Ge(1,"mech","切割机甲","plant",330,11,455,.84,3.2,"cut","持续切割装甲与建筑");Ge(1,"jam","噪声干扰车","plant",280,11,300,.74,3.9,"emp","使机械和防御设施失能");Ge(1,"orb","引力投射车","plant tech",430,14,290,.91,3.1,"orb","将周边目标拉向弹着点");Ge(1,"titan","六足裁决者","plant tech air",740,22,820,1.19,2.15,"ray volt","长距聚焦与跳弧双武器");Ge(1,"drone","蜂鸟无人机","air",135,5,100,.46,7.8,"pulse","低成本空中拦截",Fi);Ge(1,"carrier","蜂群母舰","air tech",590,18,510,1.12,4.1,"swarm","每 14 秒释放一架临时无人机",{...Fi,nest:!0});Ge(1,"cloak","隐形截击机","air tech",365,14,230,.77,8.7,"emp pulse","隐形突袭，开火显形",{...Fi,stealth:!0});Ge(1,"sub","深空潜艇","dock",295,11,420,.88,4.2,"torp emp","潜行猎杀水面舰船",{...vc,stealth:!0});Ge(1,"ferry","穿梭浮台","dock tech",355,14,410,.9,4.7,"volt","跨水输送 · 折跃增援",{...zr,slots:5});Ge(2,"inf","撕咬者","camp",38,2,95,.31,4.65,"claw","迅速感染步兵");Ge(2,"spit","酸液喷吐者","camp",86,4,109,.35,3.4,"spit","腐蚀护甲并攻击空军");Ge(2,"bomb","囊爆虫","camp",95,4,92,.33,5.65,"suicide","近身自爆打破阵型");Ge(2,"ghost","伏行者","camp plant",140,6,146,.4,5.6,"claw","隐形绕袭 · 侦察",{stealth:!0,vision:16});Ge(2,"blood","血蛭","camp tech",175,7,153,.43,3.7,"siphon","虹吸敌人生机");Ge(2,"brute","巨噬兽","plant",265,10,670,.87,3.7,"maul","近战攻城 · 恢复能力强");Ge(2,"worm","地刺蠕虫","plant",230,9,275,.65,3.15,"spike","部署增加射程 · 对空");Ge(2,"brood","育巢者","plant tech",370,12,375,.85,2.5,"bile","远程投放临时撕咬者");Ge(2,"rex","裂地暴君","plant tech support",620,20,1380,1.18,2.65,"crush spit","震地减速 · 腐蚀飞溅");Ge(2,"regen","共生体","plant",245,8,315,.75,3.65,"","治疗所有附近生物",{medic:!0});Ge(2,"wing","翼爪兽","air",155,6,162,.47,7.5,"talon","飞行扑杀 · 传播感染",Fi);Ge(2,"gas","浮空毒囊","air",265,10,240,.79,5.6,"toxin","大范围播撒瘟疫",Fi);Ge(2,"queen","孵化女王","air tech",515,17,555,1.01,4.3,"siphon","空中不断孵化翼爪兽",{...Fi,nest:!0});Ge(2,"eel","潮行者","dock",160,6,245,.55,5.8,"claw","两栖突击 · 绕过桥梁",zr);Ge(2,"whale","渊鲸","dock tech",485,17,920,1.16,3.55,"bile spike","岸线孵化与骨刺齐射",vc);var Ys=[[["复合陶甲","地面载具再减伤 22%"],["钨芯穿甲","炮弹与轨道炮伤害 +35%"],["火控雷达","所有远程射程 +18%"]],[["相位屏障","护盾容量翻倍"],["过载棱镜","光束与电弧伤害 +35%"],["并行打印","生产速度 +40%"]],[["骨质增生","生物最大生命 +30%"],["猛烈毒株","感染与腐蚀持续时间翻倍"],["群体凶性","受伤后攻击速度 +45%"]]],Gr=[[["空投增援","降下三名步枪兵与猎车兵"],["轨道轰炸","大范围攻城，延迟 3 秒落地"]],[["静电封锁","区域内机械失能并冻结步兵"],["时空裂隙","将选中的部队传送至目标并触发电磁风暴"]],[["狂热复苏","区域友军治疗且加速"],["天降虫群","空降八只撕咬者和两只巨噬兽"]]];Ge(0,"eng","工兵班","camp support",235,9,125,.38,3.45,"","集火残血建筑可接管，无法夺取总部",{engineer:!0});Ge(1,"relay","相位中继机","air support",285,10,115,.54,5.65,"","飞临空地，部署为可建设的供能节点",{...Fi,root:"grid"});Ge(2,"seed","播种囊","camp mine",205,8,200,.44,3.85,"","两栖潜行，部署为前线孵化池",{...zr,root:"camp",stealth:!0});var Mc=[[["钢铁纵队","出发时增配一辆山猫装甲车"],["荒原游骑","矿车和步兵移速 +28%，增配猎车兵"]],[["天幕监视","开局两架蜂鸟，先手制空"],["超导回路","开局多一座聚变堆，护盾恢复速度翻倍"]],[["黑潮","起始撕咬者额外四只"],["远播","初始携带一个播种囊，前出扎根"]]];it("javelin","蜂刺防空弹",88,12,2.6,"missile",{airOnly:!0,speed:19,splash:1.9});it("mortar","破垒迫击炮",117,13,4,"lob",{min:3,structure:2.1,speed:11,splash:2.1});it("tesla","谐振电弧",35,8.6,1.36,"arc",{chain:4,aa:!0});it("null","零点脉冲",40,10,3.8,"ice",{emp:2.1,slow:3,aa:!0,splash:2.4});it("plague","寄生针雨",26,7.6,1.18,"spike",{virus:12,aa:!0,splash:1.9});it("leech","共生虹吸",43,5.4,1.1,"drain",{heal:.95});var Vr=[[["javelin","air",165,"追踪空中集群"],["mortar","plant",195,"远程轰击建筑"]],[["tesla","support",165,"传导至四个邻近目标"],["null","air",195,"范围减速与失能"]],[["plague","air",130,"对空与群体感染"],["leech","support",160,"吸血维持续航"]]],bp=[["tank","apc","heavy"],["mech","jam","titan"],["brute","worm","rex"]],Hr=n=>bp[n.side].includes(n.key);var xe=(n,e)=>({x:n,y:e}),Le=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y),Kt=(n,e,t)=>Math.min(t,Math.max(e,n));function Zs(n){return()=>(n=n*16807%2147483647)/2147483647}var un=[xe(14,56),xe(82,16),xe(13,13)],wp=[["灰港撤离",0,"双桥工业区","38,0 39,21 54,41 60,72","23,32 34,32;68,40 80,39","12,57 30,54 62,24 84,16;12,13 84,15;19,54 84,52"],["碎石盆地",2,"环形山口","","29,15 48,9 65,15;32,54 51,62 70,57;36,29 36,42;60,27 60,40","14,56 18,35 81,35 82,16;13,13 46,35 83,58"],["冰河哨线",3,"三处渡口","0,32 32,35 64,29 96,37","40,10 40,21;58,47 63,64","14,56 47,32 82,16;13,13 15,55;83,17 80,56 15,56"],["失落街区",1,"巷战核心","","29,23 36,23;61,48 68,48;41,43 51,43;48,26 56,26","14,56 14,13 82,13 82,56 14,56;10,35 89,35;47,10 47,61;31,14 31,55;64,12 64,58"],["潮汐闸口",0,"三角洲","50,0 47,33 34,72;47,33 96,50","26,20 30,29;66,23 68,30","14,56 14,13 82,16;14,56 72,57 82,16;14,56 60,22"],["褐铁荒原",2,"南北夹击","","36,0 37,29;56,46 52,72;46,30 50,40;70,26 76,33","13,13 20,43 72,42 82,16;14,56 32,36 84,16;17,55 80,59"],["极夜深井",3,"放射矿场","0,29 34,30;96,43 65,43","38,22 45,16;47,55 55,48","13,13 48,36 82,16;14,56 48,36 83,56;14,56 14,13"],["沉城",1,"运河包围","31,0 31,49 96,49;67,72 67,24 0,24","","14,56 51,56 51,15 82,16;13,13 13,56;82,16 82,56;12,36 83,36;24,43 39,43"],["雾林回廊",0,"狭长隘路","","3,33 38,33;56,39 95,39;32,11 62,12;34,59 62,56","14,56 47,36 82,16;13,13 47,36 85,60"],["盐湖禁区",2,"中央岛","28,37 43,20 65,24 69,46 51,52 28,37","","13,13 48,36 83,16;14,56 48,36 82,58;14,56 14,13"],["陨石冰原",3,"多环礁群","0,40 25,42 39,23 66,46 97,41","35,48 40,56;59,12 50,17","14,56 14,13 82,16;14,56 84,56 82,16;47,10 48,62"],["天线阵列",1,"交叉火力","","28,9 28,24;68,45 68,62;42,32 54,32;43,42 54,42","13,13 48,37 82,16;14,56 48,37 82,58;32,6 32,68;62,6 62,68"],["白桦前线",0,"阶梯防线","15,72 34,48 65,42 96,24","34,8 34,25;50,25 56,34","14,56 60,56 82,16;13,13 14,56;13,13 82,16;48,36 48,60"],["日蚀峡谷",2,"错位山脊","","4,30 28,30 36,20;55,52 63,39 94,39;47,23 47,44","14,56 25,40 41,34 67,29 82,16;13,13 13,56;13,13 82,16"],["北海栈桥",3,"深水长桥","42,0 49,25 43,72;58,0 51,40 55,72","","14,56 82,56 82,16;13,13 82,16;13,13 14,56;24,36 70,36"],["夜航码头",1,"滨海码头","0,6 49,9 66,23 70,53 96,67","32,28 54,28;36,48 52,48","14,56 14,13 82,16;14,56 82,56 82,16;14,36 83,36"],["黑水沼泽",0,"河湾登陆","0,28 33,40 38,69;55,0 65,35 96,47","34,18 40,22;59,52 69,54","13,13 48,36 82,16;14,56 48,36 80,57;13,13 14,56"],["巨兽墓地",2,"多路渗透","","26,28 36,39 28,48;66,21 57,35 67,45;42,7 49,22;48,48 54,65","14,56 44,36 82,16;13,13 44,36 82,56"],["白昼终点",3,"冻港突围","0,36 22,26 49,34 60,58 96,55","38,8 56,15;26,51 37,48","14,56 48,22 82,16;13,13 14,56;14,56 82,60 82,16"],["零号隔离带",1,"要塞攻坚","32,0 35,20 60,53 61,72","48,16 63,23;30,49 48,55","13,13 82,16;14,56 14,13;14,56 82,56 82,16;17,33 82,33"],["冷杉堤岸",0,"沿岸包抄","0,28 41,27 42,45 96,47","23,39 33,38;62,35 72,34","14,56 14,13 82,16;14,56 82,56 82,16;13,13 48,36 82,56"],["长风沙海",2,"战略高地","","36,17 49,23 59,15;33,52 46,46 63,51;14,33 25,33;74,39 86,39","14,56 48,35 82,16;13,13 48,35 82,56;14,56 14,13"],["雪盲断崖",3,"双侧绕行","48,0 51,19;44,72 47,56","23,34 75,34","14,56 14,13 82,16;14,56 82,56 82,16"],["灰烬之心",1,"内环都市","0,36 31,36;65,36 96,36","34,24 34,48;62,24 62,48","14,56 14,13 82,16 82,56 14,56;48,14 48,56;23,7 23,65;73,7 73,64"],["三港封锁",0,"海战 · 潮汐线","0,35 27,36 65,36 96,34;16,0 16,72;81,0 81,72","38,9 38,24;52,49 52,64","14,56 14,13 82,16;14,56 52,58 82,16;12,34 96,35"],["浮冰航道",3,"海战 · 南北湾","0,37 15,35 58,42 79,32 96,31;22,0 24,72;72,0 68,72","35,21 57,23;38,52 57,58","14,56 13,13 82,16;14,56 82,56 82,16;48,12 48,60"],["离岸都市",1,"海战 · 大运河","9,0 28,28 24,72;88,0 67,34 72,72;0,37 96,37","41,29 41,16;54,45 54,60","14,56 14,13 82,16 82,56 14,56;14,56 82,16;13,13 82,56"]],Sc=n=>n?n.split(";").map(e=>e.split(" ").map(t=>xe(...t.split(",").map(Number)))):[],On=wp.map(([n,e,t,i,s,r],o)=>({id:o,name:n,bio:e,desc:t,naval:o>=24,rivers:Sc(i),hills:Sc(s),roads:Sc(r)}));function wc(n,e,t){let i=t.x-e.x,s=t.y-e.y,r=Kt(((n.x-e.x)*i+(n.y-e.y)*s)/(i*i+s*s),0,1);return Math.hypot(n.x-e.x-i*r,n.y-e.y-s*r)}var Jo=(n,e)=>Math.min(200,...e.flatMap(t=>t.slice(1).map((i,s)=>wc(n,t[s],i)))),bc=new Map,Nt=n=>Math.floor(n.y)*96+Math.floor(n.x),Fn=n=>xe(n%96+.5,Math.floor(n/96)+.5);function fn(n){if(bc.has(n))return bc.get(n);let e=On[n],t=Zs(481+n*617),i=[],s=[];for(let h=0;h<6912;h++){let p=Fn(h),f=un.some(d=>Le(d,p)<11),u=Jo(p,e.roads)<2.1,g=!f&&Jo(p,e.rivers)<4.6+Math.sin(p.x*.35+p.y*.23)*.6,y=!f&&!u&&Jo(p,e.hills)<2.4+t()*.7;i.push(g?u?4:2:y?3:u?1:0)}let r=[];function o(h,p,f){let u=xe(h,p);for(let g=0;g<6912;g++)Le(u,Fn(g))<=f&&i[g]>1&&i[g]!==4&&(i[g]=i[g]===2?4:0);return r.push(u),u}let a=[[6,50],[90,22],[6,20],[31,60],[66,12],[27,10],[46,38],[82,58],[24,34],[69,36]].map(([h,p],f)=>o(f<3?h:h+Math.floor(t()*7-3),f<3?p:p+Math.floor(t()*7-3),2.5)),c=[[31,43],[63,28],[51,55]].map(([h,p])=>o(h+Math.floor(t()*8-4),p+Math.floor(t()*8-4),3.4));for(let h=0;h<280;h++){let p=xe(2+t()*92,2+t()*68);if(i[Nt(p)]||r.some(u=>Le(u,p)<4)||un.some(u=>Le(u,p)<13))continue;let f=t()<(e.bio===1?.85:.16);if(!(f&&Jo(p,e.roads)<4.6)&&!s.some(u=>Le(p,u)<(u.ruin||f?4:1.7))&&(s.push({...p,ruin:f,s:t(),a:t()*6.28}),f))for(let u=0;u<i.length;u++)Le(Fn(u),p)<1.8&&i[u]===0&&(i[u]=5)}let l={...e,tiles:i,posts:c,ore:a,props:s};return bc.set(n,l),l}var Js=["歼灭","据点争夺","坚守","破袭"],es=[["最后一班车",0,2,"灰港车站还有一列载满平民的列车。保护指挥部，撑到列车出城。","末班车穿过封锁线，列车员带回了零号研究所的运单。"],["沙海电波",1,1,"运单上的目的地藏在无线电记录里，夺下两座中继站完成解密。","信号来自北海。失踪的船团正向冰河前进。"],["冰面封锁",2,3,"雪线上空满是实验机。优先炸毁两处敌方军工与科研设施，打通救援航道。","实验机坠入冰层，你从黑匣子里听见了人声。"],["城中之城",3,0,"黑匣子揭露了培养感染者的计划。摧毁研究所与失控母巢，让城市重见天光。","天亮了。幸存者返回街区，研究员留下了一套未完成的协议。"],["守密人",4,2,"主网下线，独立供能。守住中央智核，等待协议拷贝完成。","拷贝恢复。研究日志显示，最初感染样本仍在生长。"],["远端接入",5,1,"接入沙漠深处的气象塔，追踪样本的迁移信号。","信号分裂成两束，一束落在冻土，另一束直入海底。"],["镜像回声",6,3,"夺下任意中继站可令敌方建筑瘫痪 36 秒。派蜂群母舰沿南侧绕行，清除两座高级设施。","样本已经学会向仪器发送伪造读数。"],["归零",7,0,"病毒已进入供水网。跨越运河，清除另外两座核心后关闭总闸。","闸门关闭了。远方海面露出一片暗红色的岛屿。"],["破茧",8,2,"林间第一座母巢刚刚苏醒。扩散菌毯，扛过人类的焚烧行动。","残火熄灭，根系穿过了山体。"],["潮下低语",9,1,"用潮行者渡过盐湖，让两座中继站同时听到母巢的指令。","湖面泛起涟漪，冰原另一端传来了回应。"],["猎场",10,3,"敌方工厂在制造针对母巢的兵器。跃过冰隙，把生产线变成孵化场。","工业区一片寂静，天空布满了刚刚破茧的飞兽。"],["共同意志",11,0,"联军和研究所正在合围。让新生的虫群夺回最后一块土地。","所有发射塔同时沉默。没有人知道海港深处，是否还有列车驶过。"]].map(([n,e,t,i,s],r)=>({id:r,name:n,map:e,mode:t,story:i,ending:s,side:Math.floor(r/4)}));function Du(n,e=1,t=0){let i=es[n];return{mission:n,side:i.side,map:i.map,mode:i.mode,rival:[2,1,1,1,0,2,0,2,0,1,1,0][n],cash:1700,format:n%4===3?2:0,difficulty:e,doctrine:t}}var Nu=new WeakMap;function Uu(n){let e=Nu.get(n);if(e?.rev===n.rev)return e;let t=fn(n.map),i=new Uint8Array(6912);for(let r of n.all)if(Ne[r.type].house&&r.hp>0){let o=Ne[r.type].rad;for(let a=Math.max(0,Math.floor(r.x-o));a<=r.x+o&&a<96;a++)for(let c=Math.max(0,Math.floor(r.y-o));c<=r.y+o&&c<72;c++)(a+.5-r.x)**2+(c+.5-r.y)**2<o*o&&(i[a+c*96]=1)}let s={tiles:t.tiles,block:i,rev:n.rev};return Nu.set(n,s),s}function Xr(n,e,t){if(t<0||t>=6912)return!1;if(e.fly)return!0;if(n.block[t])return!1;let i=n.tiles[t];return e.boat?i===2||i===4:i!==3&&i!==5&&(i!==2||e.amph)}function As(n,e,t){return t.x>0&&t.x<96&&t.y>0&&t.y<72&&Xr(Uu(n),e,Nt(t))}function Es(n,e,t,i=10){if(As(n,e,t))return xe(t.x,t.y);for(let s=.7;s<=i;s+=.65)for(let r=0;r<6.28;r+=.6/s){let o=xe(t.x+s*Math.cos(r),t.y+s*Math.sin(r));if(As(n,e,o))return o}}var Ac=6912,Tc=new Int32Array(Ac),Wr=new Float32Array(Ac),$o=new Uint8Array(Ac),Tp=[1,-1,96,-96,97,-95,95,-97];function Ap(n,e,t){let i=n.length;for(;i>0&&n[i-1>>1][1]>t;)n[i]=n[i-1>>1],i=i-1>>1;n[i]=[e,t]}function Ep(n){let e=n[0][0],t=n.pop();if(n.length){let i=0;for(;i*2+1<n.length;){let s=i*2+1;if(s+1<n.length&&n[s+1][1]<n[s][1]&&s++,t[1]<=n[s][1])break;n[i]=n[s],i=s}n[i]=t}return e}function Ec(n,e,t,i=.35){let s=Ne[e.type],r=Uu(n);if(s.fly)return[xe(t.x,t.y)];let o=Nt(e),a=Nt(t),c=Xr(r,s,a)&&i<=1,l=[[o,0]];Tc.fill(-1),Wr.fill(1/0),$o.fill(0),Wr[o]=0;let h=o,p=1/0;for(;l.length;){let u=Ep(l);if($o[u])continue;$o[u]=1;let g=Fn(u),y=Le(g,t);if(y<p&&(p=y,h=u),c&&u===a||!c&&y<Math.max(1,i)){h=u;break}for(let d=0;d<8;d++){let m=u+Tp[d];if($o[m]||!Xr(r,s,m)||Math.abs(m%96-u%96)>1||d>=4&&(!Xr(r,s,u+(m%96-u%96))||!Xr(r,s,u+(m>u?96:-96))))continue;let v=Wr[u]+(d>=4?1.414:1)*(r.tiles[m]===1?.88:1);v>=Wr[m]||(Wr[m]=v,Tc[m]=u,Ap(l,m,v+Math.hypot(m%96+.5-t.x,Math.floor(m/96)+.5-t.y)))}}let f=[];for(let u=h;u!==o&&u>=0;u=Tc[u])f.push(Fn(u));return h===a&&c&&(f[0]=xe(t.x,t.y)),f.reverse()}function Rs(n,e,t,i,s){let r=Ne[e.type];if(Le(e,t)<=i)return!0;(!e.path||e.rev!==n.rev||Le(e.goal,t)>2||!e.path.length&&n.clock>e.retry)&&(e.path=Ec(n,e,t,i),e.goal=xe(t.x,t.y),e.rev=n.rev,e.retry=n.clock+2);let o=fn(n.map).tiles[Nt(e)],a=r.speed*s*(!e.team&&r.side===0&&n.doctrine&&(r.body==="inf"||r.miner)?1.28:1)*(e.chill>0?.46:e.rage>0?1.55:1)*(!r.fly&&(o===1||o===4)?1.18:1);for(;a>0&&e.path.length;){let c=e.path[0],l=Le(e,c);if(l<.01){e.path.shift();continue}let h=Math.min(l,a);if(e.angle=Math.atan2(c.y-e.y,c.x-e.x),e.walk=!0,e.x+=(c.x-e.x)*h/l,e.y+=(c.y-e.y)*h/l,a-=h,h>=l&&e.path.shift(),Le(e,t)<=i)return!0}return!e.path.length}function Fu(n,e,t){let i=Ne[e.type],s=Ne[t.type];if(!!i.fly!=!!s.fly||s.house||t.in||t.hp<=0)return;let r=e.x-t.x,o=e.y-t.y,a=(i.rad+s.rad)*.89;if(Math.abs(r)>a||Math.abs(o)>a)return;let c=Math.hypot(r,o);if(c>=a)return;let l=c?Math.atan2(o,r):e.id,h=(a-c)*.32,p=Math.cos(l)*h,f=Math.sin(l)*h;!e.deploy&&As(n,i,xe(e.x+p,e.y+f))&&(e.x+=p,e.y+=f),!t.deploy&&As(n,s,xe(t.x-p,t.y-f))&&(t.x-=p,t.y-=f)}var _i=(n,e=0)=>n.all.filter(t=>t.team===e&&t.hp>0),Rc=new Map;function Q(n){let e=Ne[n.type];if(!n.kit)return e;let t=n.type+n.kit;return Rc.has(t)||Rc.set(t,{...e,guns:[...e.guns,n.kit]}),Rc.get(t)}function Pc(n,e,t,i=!1){if(!e||!qt(e)||e.kit||!Hr(Q(e))||e.team!==0||e.temporary)return"选择未改装的常规作战单位";let{side:s}=Q(e),[r,o,a]=Vr[s][t],c=Bi(n);if(s!==c.team.side)return"仅能改装本方制式装备";let l=["tech",o].filter(h=>!c.have.has(h));return l.length?"需要"+l.map(h=>Ne[s+h].name).join("、"):c.online?c.team.money<a?hn[s].res+"不足":(i||(e.kit=r,c.team.money-=a,Oi(n,"heal",e,e,.8),dn(n,Q(e).name+" 已加装"+sn[r].name)),""):"供能不足"}var qt=n=>n&&n.hp>0&&!n.build&&!n.in,Ou=(n,e=0)=>_i(n,e).filter(qt),jo=(n,e=0)=>Ou(n,e).filter(t=>Q(t).speed&&!Q(t).miner),ft=n=>Q(n).key,xi=(n,e)=>n.all.find(t=>t.id===e),Bn=(n,e)=>e.reduce((t,i)=>!t||Le(n,i)<Le(n,t)?i:t,null),gi=(n,e,t)=>e!==t&&(n.allied?!e||!t:!0);function Bi(n,e=0){let t=n.teams[e],i=0,s=24,r=0,o=0,a=new Set,c=_i(n,e);for(let l of c){let h=Q(l);l.temporary||(i+=h.pop||0);for(let p of l.q)i+=Ne[p.type].pop;qt(l)&&(a.add(h.key),h.key==="stock"&&(s+=14),h.power>0&&!(l.emp>0)&&(r+=h.power),h.power<0&&(o-=h.power))}return{pop:i,limit:Math.min(120,s),output:r,load:o,online:r>=o,have:a,list:c,team:t}}function dn(n,e){n.news.unshift({text:e,time:n.clock}),n.news.length=Math.min(6,n.news.length)}function Oi(n,e,t,i,s=.42,r={}){n.headless||n.fx.push({kind:e,x:t.x,y:t.y,tx:i?.x,ty:i?.y,life:s,left:s,...r})}function Bu(n,e){return Q(e).side===1?Q(e).hp*(n.teams[e.team].up[0]?.48:.24):0}function _t(n,e,t,i,s=0,r=n.teams[e].side){let o=n.teams[e],a=r+t,c=Ne[a],l=c.hp*(o.side===2&&o.up[0]?1.3:1),h={type:a,x:i.x,y:i.y,id:++n.uid,team:e,hp:l*(s?.25:1),max:l,build:s,cd:[],kills:0,xp:0,rank:0,angle:e?2.6:-.56,q:[],orders:[],stance:"guard",lastHit:-10,spawnCD:8};return h.shield=s?0:Bu(n,h),c.house&&n.rev++,n.all.push(h),h}function Qo({map:n=0,side:e=0,mode:t=0,difficulty:i=1,format:s=0,rival:r=(e+1)%3,mission:o=-1,cash:a=1450,doctrine:c=0}={}){let l=fn(n),h={version:2,map:n,mode:t,difficulty:i,format:s,mission:o,cash:a,doctrine:c,rival:r,allied:s===2,rev:0,clock:0,frame:0,uid:0,teams:[],all:[],fx:[],shots:[],events:[],news:[],posts:l.posts.map(f=>({...f,owner:-1,meter:0})),won:null,groups:{},known:Array(6912).fill(0),timeLimit:[215,300,375][i],sabotage:0},p=[e,r,3-e-r].slice(0,s===0?2:3);for(let[f,u]of p.entries()){let g=un[f],y=f===1?-1:1,d=f?1:-1,m=(_,M)=>xe(g.x+_*y,g.y+M*d),v={side:u,money:a+(f?[0,150,500][i]:0),kills:0,lost:0,earned:0,hold:0,up:[!1,!1,!1],cool:[35,90],attack:(f?[103,78,55][i]:0)+f*5,raid:0,base:g};h.teams.push(v),_t(h,f,"hq",g),_t(h,f,"grid",m(-4.6,-3.9)),_t(h,f,"camp",m(4.7,-2.9)),_t(h,f,"mine",m(-4.6,2.2)),u||_t(h,f,"truck",m(-6.2,4.2)),_t(h,f,"tower",m(6.1,4.4));for(let _=0;_<(u===2?7:4);_++)_t(h,f,"inf",m(3+_%3,1+Math.floor(_/3)));if(_t(h,f,["at","frost","spit"][u],m(3.7,3.4)),_t(h,f,["tank","mech","brute"][u],m(1.4,4.8)),!f){if(u===0&&_t(h,0,c?"at":"apc",m(-1.55,4.5)),u===1)if(c)_t(h,0,"grid",m(0,-5.9));else for(let _ of[-1,1])_t(h,0,"drone",m(_,2.8));if(u===2)if(c)_t(h,0,"seed",m(-1,4));else for(let _=0;_<4;_++)_t(h,0,"inf",m(_-2,6))}if(f&&t===1&&(v.attack=[44,32,21][i]+f*3),f===2&&h.allied&&(v.attack+=[95,58,32][i]),f&&t===3)for(let[_,M,A]of[["plant",-1,6],["tech",6,.4]])_t(h,f,_,m(M,A))}if(l.naval)for(let[f,u]of h.teams.entries()){let g=Ne[u.side+"dock"],y=u.base,m=l.tiles.flatMap((M,A)=>M===2?[Fn(A)]:[]).filter(M=>Le(M,y)<19).sort((M,A)=>Le(M,xe(48,36))-Le(A,xe(48,36))).find(M=>!$r(h,f,g,M,!1));if(!m)continue;let v=_t(h,f,"dock",m);v.rally=xe(48,36);let _=Ic(h,v,Ne[["0ship","1sub","2whale"][u.side]]);_&&jt(h,[_],"stop")}if(o===6&&(_t(h,0,"cloak",xe(19,50)),_t(h,0,"carrier",xe(15,48))),o>=0&&t===1)for(let f of h.posts)for(let u of[-1,1]){let g=_t(h,1,"inf",xe(f.x+1,f.y+u));g.stance="hold"}return ta(h),dn(h,["矿车已出发。建造装甲车间，展开重火力。","保持电力富余，护盾会在脱战后充能。","沿晶脉铺设消化囊，在菌毯上恢复生命。"][e]),h}function Jr(n,e,t){let i=n.teams[e];i.money+=t,i.earned+=t}var Cs=n=>ft(n)==="hq"?14:ft(n)==="support"?13:ft(n)==="wall"?0:Q(n).side===2?8:10;function ts(n,e,t,i=Bi(n,e)){let s=t.needs.filter(r=>!i.have.has(r));return s.length?"需要"+s.map(r=>Ne[t.side+r].name).join("、"):i.team.money<t.cost?hn[t.side].res+"不足":t.pop&&i.pop+t.pop>i.limit?i.limit===120?"已达战场上限":"需要"+Ne[t.side+"stock"].name:t.speed&&!i.list.some(r=>ft(r)===t.factory&&qt(r)&&r.q.length<6)?"生产队列已满":t.house&&i.list.filter(r=>r.build>0).length>=3?"最多同时建造三座设施":""}function $r(n,e,t,i,s=!0){let r=t.rad,o=fn(n.map);if(s){let l=ts(n,e,t);if(l)return l}if(i.x<r||i.y<r||i.x>=96-r||i.y>=72-r)return"超出边界";if(!n.all.some(l=>l.team===e&&qt(l)&&Q(l).house&&Le(l,i)<=Cs(l)))return"需在己方建筑范围内";if(n.all.some(l=>!l.in&&!Q(l).fly&&Le(l,i)<r+Q(l).rad+.18))return"位置被占用";if(o.ore.some(l=>Le(l,i)<r+1.3)||o.posts.some(l=>Le(l,i)<r+1.4))return"请避开晶脉和中继站";let a=!1,c=!1;for(let l=-r;l<=r+.01;l+=r/2)for(let h=-r;h<=r+.01;h+=r/2){let p=o.tiles[Nt(xe(i.x+l,i.y+h))];if(p===3||p===5||p===4)return"山地、废墟和桥梁不可建造";p===2?a=!0:c=!0}if(t.key==="dock"){if(!c||!a)return"船坞需要横跨水岸"}else if(a)return"这里是深水区";return t.key==="mine"&&t.side!==0&&!o.ore.some(l=>Le(l,i)<=13)?"采集设施需靠近晶脉":""}function Ko(n,e,t,i){let s=$r(n,e,t,i);return s||(n.teams[e].money-=t.cost,_t(n,e,t.key,i,t.time),"")}function qr(n,e,t,i){let s=Bi(n,e),r=ts(n,e,t,s);return r||(s.list.filter(a=>ft(a)===t.factory&&qt(a)&&a.q.length<6).sort((a,c)=>+(c.id===i)-+(a.id===i)||a.q.length-c.q.length)[0].q.push({type:t.id,left:t.time}),s.team.money-=t.cost,"")}function ea(n,e,t){if(!e?.q[t])return;let i=e.q.splice(t,1)[0];n.teams[e.team].money+=Ne[i.type].cost}function Lc(n,e){if(!e||ft(e)==="hq"||!Q(e).house||e.hp<=0)return;let t=n.teams[e.team];for(t.money+=Math.round(Q(e).cost*(e.build?.85:.55*e.hp/e.max));e.q.length;)ea(n,e,0);e.hp=0,e.sold=!0}function Dc(n,e,t){let i=Bi(n,e),s=i.team;return i.have.has("tech")?s.study||s.up[t]?"已有研究或正在研发":s.money<420?"研究需要 420 资源":(s.money-=420,s.study={j:t,left:24},""):"需要"+Ne[s.side+"tech"].name}function Nc(n,e){for(let t of n.all.filter(i=>i.in===e.id)){let i=Es(n,Q(t),xe(e.x+Math.cos(t.id)*2,e.y+Math.sin(t.id)*2),5);i&&Object.assign(t,i,{in:0,path:null})}}function Uc(n,e){for(let t of e){let i=Q(t);if(i.root){let s=n.teams[t.team],r=Ne[s.side+i.root],o=fn(n.map),a=r.rad;return n.all.some(c=>t!==c&&!c.in&&!Q(c).fly&&Le(t,c)<Q(c).rad+a)||[...o.ore,...o.posts].some(c=>Le(t,c)<a+1.3)||t.x<a||t.y<a||t.x>96-a||t.y>72-a||[0,1,2,3,4,5,6,7,8].some(c=>o.tiles[Nt(xe(t.x+(c%3-1)*a,t.y+(Math.floor(c/3)-1)*a))]>1)?"部署需要远离单位和矿脉的陆地":(_t(n,t.team,i.root,t,r.time),t.sold=!0,t.hp=0,r.name+" 开始部署")}i.slots?Nc(n,t):["tank","arty","worm","orb","aa","at","spot"].includes(i.key)&&(t.deploy=!t.deploy,t.orders=[],t.path=null)}}function jt(n,e,t,i,s=null,r=!1){let o=e.filter(c=>Q(c).speed&&!c.in),a=Math.ceil(Math.sqrt(o.length));for(let[c,l]of e.entries()){let h=Q(l);if(h.house){t!=="stop"?l.rally=xe(i.x,i.y):l.rally=null;continue}if(r||(l.orders=[],l.path=null,l.lock=null,l.stance="guard"),l.deploy=!1,t==="stop"||t==="hold"){l.stance=t==="stop"?"guard":"hold";continue}if(h.miner){l.ore=Bn(i,fn(n.map).ore),l.home=!1;continue}let p=s||o.length===1?0:(c%a-(a-1)*.5)*1.6,f=s||o.length===1?0:(Math.floor(c/a)-(a-1)*.5)*1.6,u=xe(Kt(i.x+p,.6,96-.6),Kt(i.y+f,.6,72-.6));l.orders.length<18&&l.orders.push({...u,cmd:t,target:s?.id,origin:xe(l.x,l.y)})}}function Ic(n,e,t,i=0){let s=e.rally||xe(Kt(e.x+(e.team===1?-1:1)*(Q(e).rad+2),1,95),Kt(e.y+(e.team?1:-1)*1.5,1,71)),r;if(t.boat){let a=fn(n.map).naval?xe(48,36):s,c=[];for(let l=-4;l<=4;l++)for(let h=-4;h<=4;h++){let p=xe(e.x+l,e.y+h);As(n,t,p)&&c.push(p)}c.sort((l,h)=>Le(l,a)-Le(h,a)),r=c.find(l=>Le(Ec(n,{...l,type:t.id},a,3).at(-1)||l,a)<5)||c[0]}else r=Es(n,t,xe(e.x+Math.cos(Math.atan2(s.y-e.y,s.x-e.x))*(Q(e).rad+1.2),e.y+Math.sin(Math.atan2(s.y-e.y,s.x-e.x))*(Q(e).rad+1.2)),8);if(!r)return;let o=_t(n,e.team,t.key,r);return i&&(o.temporary=n.clock+i),!t.miner&&e.rally&&jt(n,[o],"attack",e.rally),o}function Zr(n,e,t,i,s=[]){let r=Bi(n,e),o=r.team;return r.have.has(t?"ultimate":"tech")?r.online?o.cool[t]>0?"正在充能":!e&&n.known[Nt(i)]!==2?"需要目标区域视野":o.side===1&&t&&!s.length?"请先选择部队":(o.cool[t]=t?120:65,n.events.push({x:i.x,y:i.y,i:e,j:t,left:t?3:.7,group:s.map(a=>a.id)}),e&&t&&dn(n,"敌方发动战略打击，注意小地图！"),""):"供能不足":"需要"+Ne[o.side+(t?"ultimate":"tech")].name}function Rp(n,e){let t=e.i,i=n.teams[t].side,s=e.j?7:5;Oi(n,i===0&&e.j?"blast":i===1?"emp":"spore",e,null,1.4,{r:s});for(let r of[...n.all])!qt(r)||Le(r,e)>s+Q(r).rad||(gi(n,r.team,t)?(!i&&e.j&&$s(n,null,r,Q(r).house?940:760,t),i===1&&(r.emp=e.j?10:6,r.chill=7,r.shield=0,e.j&&$s(n,null,r,265,t))):r.team===t&&i===2&&!e.j&&(r.hp=Math.min(r.max,r.hp+330),r.rage=16));if(i===1&&e.j)for(let r of e.group){let o=xi(n,r);if(o?.team!==t||!Q(o).speed||o.in)continue;let a=Es(n,Q(o),e);a&&(Object.assign(o,a),jt(n,[o],"stop",a))}if(!i&&!e.j||i===2&&e.j)for(let r=0;r<(i?10:4);r++){let o=r<(i?8:3)?"inf":i?"brute":"at",a=Ne[i+o],c=Es(n,a,xe(e.x+Math.cos(r*5)*2,e.y+Math.sin(r*5)*2));if(c){let l=_t(n,t,o,c);l.temporary=n.clock+70}}}function ta(n){let e=n.known;for(let t=0;t<e.length;t++)e[t]===2&&(e[t]=1);for(let t of[...Ou(n),...n.posts.filter(i=>i.owner===0)]){let i=t.type&&Q(t),s=i?.vision||(i?i.house?14:Math.max(11,...i.guns.map(r=>sn[r].range+2)):13);for(let r=Math.max(0,Math.floor(t.y-s));r<Math.min(72,t.y+s);r++){let o=Math.sqrt(Math.max(0,s*s-(r+.5-t.y)**2));e.fill(2,r*96+Math.max(0,Math.floor(t.x-o)),r*96+Math.min(96,Math.ceil(t.x+o)))}}}function ku(n,e,t){return!Q(e).stealth||e.exposed>0?!1:!n.all.some(i=>i.team===t&&qt(i)&&Le(e,i)<(Q(i).vision?13:4))}var ns=(n,e)=>!e.in&&(e.team===0||n.known[Nt(e)]===2&&!ku(n,e,0)),Yr=(n,e,t)=>t.range*(e.deploy?1.36:1)*(e.rank>=2?1.1:1)*(n.teams[e.team].side===0&&n.teams[e.team].up[2]?1.18:1);function Cp(n,e,t){let i=Bn(e,n.all.filter(o=>o.team===e.team&&ft(o)==="mine"&&qt(o)));if(!i)return;let s=e.home?i:e.ore||Bn(i,fn(n.map).ore),r=e.home?Q(i).rad+1.15:2.05;if(Le(s,e)>r){Rs(n,e,s,r-.55,t);return}e.home?(Jr(n,e.team,84),e.home=!1,e.path=null,Oi(n,"cash",e,null,1)):(e.work=(e.work||0)+t)>2.8&&(e.work=0,e.home=!0,e.path=null)}function Ip(n,e,t,i){let s=i.team,r=Q(e);if(e.build){let a=Math.min(e.build,t*(i.online||r.power>=0?1:.55));e.build-=a,e.hp=Math.min(e.max,e.hp+a/r.time*e.max*.75),e.build||(e.team||dn(n,r.name+" 已就绪"),!r.side&&r.key==="mine"&&Ic(n,e,Ne["0truck"]));return}if(e.repair&&e.hp<e.max&&s.money>t*8?(e.hp=Math.min(e.max,e.hp+39*t),s.money-=t*8):e.hp>=e.max&&(e.repair=!1),e.emp>0)return;if(r.key==="mine"&&s.side){let a=fn(n.map),c=Bn(e,a.ore);if(Le(c,e)<13){let l=i.list.filter(h=>ft(h)==="mine"&&qt(h)&&Bn(h,a.ore)===c).length;Jr(n,e.team,t*(r.side===1?11+Kt(i.output-i.load,0,90)*.053:13.5)*(i.online?1:.42)/Math.pow(l,.66))}}let o=e.q[0];o&&(o.left-=t*(i.online?1:.36)*(r.side===1&&s.up[2]?1.4:1))<=0&&Ic(n,e,Ne[o.type])&&e.q.shift()}function $s(n,e,t,i,s=e?.team,r=null){if(!t||t.hp<=0||t.in)return;let o=Q(t),a=n.teams[t.team],c=n.teams[s];if(r&&(r.hard&&o.body==="armor"&&(i*=r.hard),r.soft&&o.body==="inf"&&(i*=r.soft),o.house&&(i*=r.structure||1),!a.side&&o.body==="armor"&&!o.boat&&(i*=a.up[0]?.64:.82),o.body==="armor"&&["bullet","bite"].includes(r.style)&&!r.splash&&(i*=.65),o.house&&["bullet","bite"].includes(r.style)&&!r.structure&&(i*=.55),!c.side&&c.up[1]&&["shell","rail","lob"].includes(r.style)&&(i*=1.35),c.side===1&&c.up[1]&&["laser","arc"].includes(r.style)&&(i*=1.35),r.emp&&o.body!=="inf"&&o.side!==2&&(t.emp=r.emp),r.slow&&(t.chill=r.slow),r.burn&&(t.burn=r.burn,t.burnTeam=s),r.mark&&(t.mark=r.mark),r.virus&&o.body==="inf"&&(t.virus=r.virus*(c.up[1]?2:1),t.virusTeam=s),r.acid&&(t.acid=r.acid*(c.up[1]?2:1)),r.heal&&e&&(e.hp=Math.min(e.max,e.hp+i*r.heal)),r.steal&&!o.house&&t.hp<t.max*.42&&!t.temporary&&t.type!=="1hack")){Nc(n,t),t.team=s,t.orders=[],t.path=null,t.shield=0,t.lock=null,Oi(n,"emp",t,null,.7,{r:2});return}if(i*=(t.acid>0?1.4:1)*(t.mark>0?1.27:1)*(t.reduce?.7:1)*(1+(e?.rank||0)*.16),s&&t.team===0&&(i*=[.7,1,1.13][n.difficulty]),t.shield>0){let l=Math.min(t.shield,i);t.shield-=l,i-=l}if(t.hp-=i,t.lastHit=n.clock,!t.team&&o.house&&n.clock>(n.alert||0)&&(n.alert=n.clock+12,n.danger=xe(t.x,t.y),dn(n,o.name+" 遭到攻击 · 按空格查看")),t.hp<=0&&s!==void 0){if(c.kills++,a.lost++,e&&(e.kills++,e.xp+=o.house?3:1,e.rank=e.xp>=7?2:e.xp>=3?1:0),c.side===2&&Jr(n,s,o.house?85:24),t.virus>0&&!t.temporary&&t.virusTeam!==t.team&&n.teams[t.virusTeam]?.side===2){let l=_t(n,t.virusTeam,"inf",t);l.temporary=n.clock+42}!s&&["tech","plant","air","ultimate"].includes(o.key)&&n.sabotage++}}function zu(n,e){let t=xi(n,e.from),i=sn[e.k],s=xi(n,e.to),r=i.style==="missile"&&s?s:e;if(i.splash){Oi(n,i.style==="acid"?"spore":"boom",r,null,.62,{r:i.splash});for(let o of n.all.slice()){if(!gi(n,e.i,o.team)||o.in||o.hp<=0)continue;let a=Q(o);if(a.fly&&!i.airOnly&&!i.aa||!a.fly&&i.airOnly)continue;let c=Le(o,r);if(!(c>i.splash+a.rad)){if(i.pull&&!a.house&&c>1){let l=xe(o.x+(r.x-o.x)*.52,o.y+(r.y-o.y)*.52);As(n,a,l)&&Object.assign(o,l,{path:null})}$s(n,t,o,e.damage*(o.id===e.to?1:.68),e.i,i)}}}else s&&gi(n,e.i,s.team)&&$s(n,t,s,e.damage,e.i,i);if(i.brood&&n.all.length<320){let o=Es(n,Ne["2inf"],e);if(o){let a=_t(n,e.i,"inf",o,0,2);a.temporary=n.clock+12}}}var Cc=(n,e)=>Q(e).fly?n.aa||n.airOnly:!n.airOnly&&(!n.waterOnly||Q(e).boat||Q(e).amph);function Pp(n,e,t,i,s){let r=Q(e),o=n.teams[e.team],a=Le(e,t);e.exposed=3,e.angle=Math.atan2(t.y-e.y,t.x-e.x);let c=i.damage*(r.slots?1+.2*n.all.filter(p=>p.in===e.id).length:1);e.cd[s]=i.interval/(e.deploy?1.17:1)/(e.rage>0?1.5:1)/(r.side===2&&o.up[2]&&e.hp<e.max?1.45:1);let l=i.speed?a/i.speed:0,h={i:e.team,from:e.id,to:t.id,k:i.key,x:t.x,y:t.y,damage:c,left:l};if(Oi(n,i.style,e,t,l||.19,{from:e.id,to:t.id,air:r.fly,up:Q(t).fly,high:r.house}),l>0?n.shots.push(h):zu(n,h),i.chain||i.pierce){let p=[t],f=t;for(let u=0;u<(i.chain||i.pierce);u++){let g=Bn(f,n.all.filter(y=>gi(n,y.team,e.team)&&!y.in&&y.hp>0&&!p.includes(y)&&(i.chain?Le(f,y)<3.5:!Q(y).fly&&wc(y,e,xe(t.x+Math.cos(e.angle)*4,t.y+Math.sin(e.angle)*4))<1)));if(!g)break;Oi(n,i.style,f,g,.24),$s(n,e,g,c*.54,e.team,i),p.push(g),f=g}}i.boom&&(e.hp=0)}function Lp(n,e,t,i){let s=Q(e),r=i.team;e.walk=!1;for(let l of["chill","rage","burn","acid","virus","emp","mark","exposed"])e[l]>0&&(e[l]-=t);if(e.burn>0&&$s(n,null,e,8*t,e.burnTeam),e.hp<=0||(s.house&&Ip(n,e,t,i),e.build||e.emp>0||s.house&&!i.online&&s.power<0))return;if(r.side===1&&i.online&&n.clock-e.lastHit>5&&(e.shield=Math.min(Bu(n,e),e.shield+t*e.max*(!e.team&&n.doctrine===1?.08:.04))),e.regen&&(e.hp=Math.min(e.max,e.hp+t*e.regen)),s.miner){Cp(n,e,t);return}if(s.nest&&(e.spawnCD-=t)<=0&&i.list.length<110){e.spawnCD=14;let l=s.side===1?"drone":"wing",h=_t(n,e.team,l,e,0,s.side);h.temporary=n.clock+31}if(s.engineer&&e.orders[0]?.cmd==="focus"){let l=xi(n,e.orders[0].target);if(l&&Q(l).house&&ft(l)!=="hq"&&l.team!==e.team){Le(e,l)>Q(l).rad+1.25?Rs(n,e,l,Q(l).rad+.79,t):l.hp<=l.max*.5?(Nc(n,l),l.q=[],l.team=e.team,l.hp=l.max*.66,l.lock=null,l.emp=0,l.repair=!1,e.hp=0,e.sold=!0,dn(n,"工兵已接管 "+Q(l).name)):e.wait||(e.wait=!0,dn(n,"工兵待命 · 需先削弱目标至 50% 耐久"));return}}if((s.medic||s.repair)&&(e.help=(e.help||0)-t,e.help<=0)){let l=Bn(e,i.list.filter(h=>e!==h&&qt(h)&&!Q(h).house&&h.hp<h.max&&Le(e,h)<7&&(s.side===2||s.medic&&Q(h).body==="inf"||s.repair&&Q(h).body!=="inf")));l&&(l.hp=Math.min(l.max,l.hp+26),Oi(n,"heal",e,l,.32)),e.help=1}let o=e.orders[0],a=o?.target&&xi(n,o.target),c=()=>{e.orders.shift(),e.path=null};if(o?.target&&(!a||a.in||a.hp<=0||a.team===e.team&&o.cmd==="focus")){c();return}if(o?.cmd==="load"&&a){Le(e,a)<Q(a).rad+1.5?(a.team===e.team&&s.body==="inf"&&n.all.filter(l=>l.in===a.id).length<Q(a).slots&&(e.in=a.id,e.orders=[]),c()):Rs(n,e,a,Q(a).rad+1,t);return}if(o?.cmd==="move"){Rs(n,e,o,.36,t)&&c();return}if(s.guns.length){for(let f=0;f<s.guns.length;f++)e.cd[f]>0&&(e.cd[f]-=t);let l=o?.cmd==="focus"&&a,h=l||xi(n,e.lock),p=f=>gi(n,e.team,f.team)&&f.hp>0&&!f.in&&!ku(n,f,e.team)&&s.guns.some(u=>Cc(sn[u],f));if(!l&&(!h||!p(h)||n.frame%7===e.id%7||Le(e,h)>18)){let f=1/0;h=null;for(let u of n.all){if(Math.abs(e.x-u.x)>23||Math.abs(e.y-u.y)>23||!p(u))continue;let g=Le(e,u)-Q(u).rad-s.rad,y=0;for(let m of s.guns){let v=sn[m];Cc(v,u)&&g>=(v.min||0)&&(y=Math.max(y,Yr(n,e,v)))}if(!y||g>y+(s.house||e.stance==="hold"||e.deploy?0:3.7))continue;let d=g+(g>y?6:0)+(Q(u).house&&!Q(u).guns.length?5:0);d<f&&(h=u,f=d)}e.lock=h?.id}if(h){let f=Le(e,h)-Q(h).rad-s.rad,u=!1,g=0;for(let y=0;y<s.guns.length;y++){let d=sn[s.guns[y]];Cc(d,h)&&(g=Math.max(g,Yr(n,e,d)),f<=Yr(n,e,d)&&f>=(d.min||0)&&(u=!0,e.cd[y]>0||Pp(n,e,h,d,y)))}if(u)return;if(g&&f>g&&!e.deploy&&s.speed&&e.stance!=="hold"){Rs(n,e,h,Q(h).rad+s.rad+g*.92,t);return}if(l){c();return}}}if(s.speed&&o&&!e.deploy&&Rs(n,e,o,.5,t))if(o.cmd==="patrol"){let l=o.origin;o.origin=xe(o.x,o.y),o.x=l.x,o.y=l.y,e.path=null}else c()}function Dp(n,e,t){let i=t.list.filter(r=>ft(r)==="support"&&qt(r)&&t.online),s=t.team.side===2?t.list.filter(r=>Q(r).house&&qt(r)):[];for(let r of t.list){let o=i.some(a=>Le(r,a)<10);r.reduce=t.team.side===1&&o,r.regen=t.team.side===0&&o&&Q(r).body==="armor"?20:t.team.side===2&&s.some(a=>Le(r,a)<Cs(a))?o?19:6:0}}function Np(n,e,t){let i=t.team,s=i.side,r=i.base,o=d=>t.list.some(m=>ft(m)===d),a=d=>t.list.filter(m=>ft(m)===d).length,c=["grid","camp","mine","tower","plant",...[["support","fort","tech","air","ultimate"],["air","tech","support","fort","ultimate"],["tech","support","air","fort","ultimate"]][s]],l=!t.online||t.output-t.load<12?"grid":t.pop+6>t.limit&&t.limit<120?"stock":c.find(d=>!o(d));if(l){let d=Ne[s+l];if(!ts(n,e,d,t))for(let m=0;m<130;m++){let v=m*2.39996+e*1.2,_=3+m*.072,M=xe(r.x+Math.cos(v)*_,r.y+Math.sin(v)*_);if(!$r(n,e,d,M,!1)){Ko(n,e,d,M);break}}}if(i.money>730&&t.have.has("tech")){let d=i.up.indexOf(!1);d>=0&&Dc(n,e,d)}!s&&!a("truck")&&t.have.has("mine")&&!t.list.some(d=>d.q.some(m=>m.type==="0truck"))&&qr(n,e,Ne["0truck"]);let h=[["inf","at","tank","med","apc","arty","heli","heavy","aa","fire","spot","jet"],["inf","frost","mech","volt","drone","orb","jam","hack","carrier","titan","cloak"],["inf","inf","spit","bomb","brute","wing","worm","blood","brood","rex","gas","queen"]][s];if(t.have.has("dock")&&t.have.has("tech")){let d=[["barge","ship"],["ferry","sub"],["eel","whale"]][s];i.money>475&&a(d[1])<3&&n.clock>(i.fleet||0)&&(qr(n,e,Ne[s+d[i.raid%2]])||(i.fleet=n.clock+39))}let p=n.all.some(d=>gi(n,e,d.team)&&Q(d).fly&&Le(d,r)<28),f=h.filter(d=>!ts(n,e,Ne[s+d],t));if(f.length&&(!l||i.money>450||t.pop<11)){let d=p&&f.includes(["aa","drone","spit"][s])?["aa","drone","spit"][s]:f[((i.production=(i.production||0)+1)*5+Math.floor(n.clock/15)+e)%f.length];qr(n,e,Ne[s+d])}if(i.money>880&&t.have.has("tech")&&a("plant")<2)for(let d=0;d<16;d++){let m=xe(r.x+10*Math.cos(d),r.y+10*Math.sin(d));if(!Ko(n,e,Ne[s+"plant"],m))break}let u=jo(n,e),g=Bn(r,n.all.filter(d=>qt(d)&&gi(n,e,d.team)&&Le(d,r)<12));if(g){let d=u.filter(m=>Le(m,r)<19);d.length&&jt(n,d,"attack",g)}if(n.clock>i.attack){i.raid++;let d=n.all.filter(v=>ft(v)==="hq"&&gi(n,e,v.team)&&v.hp>0),m=n.mode===1&&i.raid%4!==0?Bn(r,n.posts.filter(v=>v.owner!==e))||n.posts[1]:d[(i.raid+e)%d.length];if(m){let v=u.filter(_=>!_.orders.length||Le(_,r)<24);if(v.length&&(jt(n,v,"attack",m),m.type)){let _=_i(n,m.team).filter(M=>ft(M)==="grid"||ft(M)==="mine");if(s===1&&_.length){let M=v.filter(A=>Q(A).fly);jt(n,M,"focus",_[0],_[0])}if(s===2){let M=v.filter(A=>Q(A).stealth||ft(A)==="bomb"||Q(A).fly);_.length&&jt(n,M,"focus",_.at(-1),_.at(-1))}if(!s){let M=v.filter(S=>ft(S)==="arty"||ft(S)==="heavy"),A=Bn(r,_i(n,m.team).filter(S=>ft(S)==="fort"||ft(S)==="tower"))||m;jt(n,M,"focus",A,A),jt(n,M,"attack",m,null,!0)}}}i.attack=n.clock+[66,47,34][n.difficulty]*[1.14,1,.77][s]}let y=Bn(r,n.all.filter(d=>qt(d)&&gi(n,e,d.team)&&Q(d).speed));if(y&&Le(y,r)<26&&i.cool[0]<=0&&Zr(n,e,0,y),i.cool[1]<=0&&t.have.has("ultimate")){let d=Bn(r,n.all.filter(m=>gi(n,e,m.team)&&ft(m)==="hq"));d&&Zr(n,e,1,d,u.slice(0,7))}}function Up(n,e){for(let i of n.posts){let s=-1;for(let r of n.all)if(!(!qt(r)||!Q(r).speed||Q(r).fly||Q(r).miner||Le(i,r)>3.8)){if(s!==-1&&s!==r.team){s=-2;break}s=r.team}s>=0&&s!==i.owner?(i.candidate!==s&&(i.candidate=s,i.meter=0),i.meter+=e/7,i.meter>=1&&(i.owner=s,i.meter=0,dn(n,hn[n.teams[s].side].name+" 占领中继站"))):i.meter=Math.max(0,i.meter-e*.12),i.owner>=0&&Jr(n,i.owner,4*e)}let t=n.all.filter(i=>ft(i)==="hq").map(i=>i.team);if(!t.includes(0))n.won=!1;else if(t.length===1)n.won=!0;else if(n.mode===2&&n.clock>=n.timeLimit)n.won=!0;else if(n.mode===3&&n.sabotage>=2)n.won=!0;else if(n.mode===1)for(let i of t){let s=n.teams[i];if(n.posts.filter(r=>r.owner===i).length>=2&&(s.hold+=e),s.hold>=75){n.won=i===0;break}}}function Fp(n,e){let t=n.teams[0].side,i=r=>n.clock+1e-9>=r&&n.clock-e<r-1e-9,s=(r,o,a,c,l=80)=>{if(!n.teams[r].out)for(let[h,p]of o.entries()){let f=Es(n,Ne[n.teams[r].side+p],xe(a.x+h%3,a.y+Math.floor(h/3)*1.4));if(f){let u=_t(n,r,p,f);u.temporary=n.clock+l,c&&jt(n,[u],"attack",c)}}};if(n.mode===2){for(let[r,o]of[47,Math.floor(n.timeLimit*.7),n.timeLimit-37].entries())if(i(o-10)&&(n.danger=un[2],dn(n,"北线发现敌军 · 10 秒后抵达")),i(o)){let a=[["inf","at","fire","tank","heli"],["drone","frost","mech","jam","cloak"],["inf","inf","inf","brute","wing"]][n.teams[1].side];s(1,a.slice(0,3+r+n.difficulty),un[2],un[0])}}if(n.mission===6&&!n.backdoor&&n.posts.some(r=>r.owner===0)){n.backdoor=!0;for(let r of _i(n,1))Q(r).house&&(r.emp=36);dn(n,"接入成功 · 敌方建筑断电 36 秒")}if(n.mode===3&&n.sabotage&&!n.breach){n.breach=!0;let r=n.all.find(o=>o.team&&["tech","plant","air","ultimate"].includes(ft(o)))||un[1];s(0,[["heli","jet"],["cloak","carrier"],["queen","gas"]][t],xe(60,66),r),dn(n,"防线突破 · 空中支援已出发")}if(n.mode===0){for(let r of[78,185,302])if(i(r-12)&&dn(n,"12 秒后援军将抵达总部"),i(r)){let o=[["heavy","arty","at","heli","tank"],["titan","orb","drone","carrier","mech"],["rex","brood","wing","queen","brute"]][t];s(0,o.slice(0,5-n.difficulty),xe(13,47),null,130),dn(n,["北境装甲预备队","中央机动编队","地下母巢的援军"][t]+"已抵达")}}}function Gu(n,e=.1){if(n.won!==null)return;n.clock+=e,n.frame++,n.mission>=0&&Fp(n,e),n.headless||(n.fx=n.fx.filter(s=>(s.left-=e)>0)),n.events=n.events.filter(s=>(s.left-=e,s.left>0?!0:(Rp(n,s),!1))),n.shots=n.shots.filter(s=>(s.left-=e,s.left>0?!0:(zu(n,s),!1)));let t=n.teams.map((s,r)=>Bi(n,r));for(let[s,r]of t.entries()){let o=r.team;if(!o.out){if(Jr(n,s,e*(s?[.8,3.5,7][n.difficulty]:2)),r.online&&(o.cool=o.cool.map(a=>Math.max(0,a-e))),o.study&&r.have.has("tech")&&r.online&&(o.study.left-=e)<=0){let a=o.study.j;if(o.up[a]=!0,o.study=null,s||dn(n,Ys[o.side][a][0]+" 研究完成"),o.side===2&&!a)for(let c of r.list)c.max*=1.3,c.hp*=1.3}n.frame%5===0&&Dp(n,s,r),s&&n.frame%[43,32,25][n.difficulty]===0&&Np(n,s,r)}}let i=n.all.slice();for(let s=0;s<i.length;s++){let r=i[s];if(r.temporary<n.clock&&(r.hp=0),!(r.hp<=0||r.in)&&(Lp(n,r,e,t[r.team]),!Q(r).house))for(let o=0;o<s;o++)Fu(n,r,i[o])}for(let s of i)if(s.hp<=0&&ft(s)==="hq"){n.teams[s.team].out=!0;for(let r of n.all)r.team===s.team&&(r.hp=0);for(let r of n.posts)r.owner===s.team&&(r.owner=-1);dn(n,hn[Q(s).side].name+" 核心已摧毁")}for(let s of n.all)if(s.hp<=0){if(Q(s).house&&n.rev++,Q(s).slots)for(let r of n.all)r.in===s.id&&(r.hp=0);s.in||(Oi(n,"boom",s,null,.7,{r:Q(s).rad*1.7}),!n.headless&&!s.sold&&n.known[Nt(s)]===2&&(Q(s).house||Q(s).body==="armor")&&(n.scars??=[],n.scars.push({x:s.x,y:s.y,r:Q(s).rad,t:n.clock}),n.scars.length>120&&n.scars.shift()))}n.all=n.all.filter(s=>s.hp>0),Up(n,e),!n.headless&&n.frame%4===0&&ta(n)}var xf=0,dh=1,_f=2;var Os=1,yf=2,br=3,gs=0,pn=1,Wn=2,Bs=0,wr=1,ph=2,mh=3,gh=4,vf=5;var ks=100,Mf=101,Sf=102,bf=103,wf=104,Tf=200,Af=201,Ef=202,Rf=203,xh=204,_h=205,Cf=206,If=207,Pf=208,Lf=209,Df=210,Nf=211,Uf=212,Ff=213,Of=214,Ia=0,Pa=1,La=2,fr=3,Da=4,Na=5,Ua=6,Fa=7,yh=0,Bf=1,kf=2,Ei=0,vh=1,Mh=2,Sh=3,bh=4,wh=5,Th=6,Ah=7;var Eh=300,qi=301,xs=302,So=303,bo=304,Oa=1e3,Mi=1001,Ba=1002,Ct=1003,ll=1004;var Rh=1005;var Qt=1006,zf=1007;var zs=1008;var yn=1009,Ch=1010,Ih=1011,Tr=1012,cl=1013,ri=1014,mn=1015,oi=1016,hl=1017,ul=1018,Gs=1020,Ph=35902,Lh=35899,Dh=1021,Nh=1022,ai=1023,bi=1026,Ri=1027,fl=1028,dl=1029,_s=1030,pl=1031;var ml=1033,wo=33776,To=33777,Ao=33778,Eo=33779,gl=35840,xl=35841,_l=35842,yl=35843,vl=36196,Ml=37492,Sl=37496,bl=37488,wl=37489,Ro=37490,Tl=37491,Al=37808,El=37809,Rl=37810,Cl=37811,Il=37812,Pl=37813,Ll=37814,Dl=37815,Nl=37816,Ul=37817,Fl=37818,Ol=37819,Bl=37820,kl=37821,zl=36492,Gl=36494,Vl=36495,Hl=36283,Wl=36284,Co=36285,Xl=36286;var io=2300,ka=2301,Ra=2302,oh=2303,ah=2400,lh=2401,ch=2402;var Gf=3200;var ql=0,Vf=1,Yi="",Ut="srgb",so="srgb-linear",ro="linear",dt="srgb";var Ca=7680;var Hf=519,Wf=512,Xf=513,qf=514,Uh=515,Yf=516,Zf=517,Fh=518,Oh=519,Jf=35044;var Bh="300 es",zn=2e3,dr=2001;function Op(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Bp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bp.Float16Array=Float16Array);function kp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function oo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $f(){let n=oo("canvas");return n.style.display="block",n}var Vu={},pr=null;function kh(...n){let e="THREE."+n.shift();pr?pr("log",e,...n):console.log(e,...n)}function Kf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ve(...n){n=Kf(n);let e="THREE."+n.shift();if(pr)pr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ke(...n){n=Kf(n);let e="THREE."+n.shift();if(pr)pr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Si(...n){let e=n.join(" ");e in Vu||(Vu[e]=!0,Ve(...n))}function jf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Qf={[Ia]:Ia,[La]:Ua,[Da]:Da,[fr]:Na,[Pa]:Pa,[Ua]:La,[Fa]:Fa,[Na]:fr},wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fc=Math.PI/180,za=180/Math.PI;function Io(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function zp(n,e){return(n%e+e)%e}function Oc(n,e,t){return(1-t)*n+t*e}function Yl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function zh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Vp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],p=i[s+3],f=r[o+0],u=r[o+1],g=r[o+2],y=r[o+3];if(p!==y||c!==f||l!==u||h!==g){let d=c*f+l*u+h*g+p*y;d<0&&(f=-f,u=-u,g=-g,y=-y,d=-d);let m=1-a;if(d<.9995){let v=Math.acos(d),_=Math.sin(v);m=Math.sin(m*v)/_,a=Math.sin(a*v)/_,c=c*m+f*a,l=l*m+u*a,h=h*m+g*a,p=p*m+y*a}else{c=c*m+f*a,l=l*m+u*a,h=h*m+g*a,p=p*m+y*a;let v=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=v,l*=v,h*=v,p*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],p=r[o],f=r[o+1],u=r[o+2],g=r[o+3];return e[t]=a*g+h*p+c*u-l*f,e[t+1]=c*g+h*f+l*p-a*u,e[t+2]=l*g+h*u+a*f-c*p,e[t+3]=h*g-a*p-c*f-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),p=a(r/2),f=c(i/2),u=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*p+l*u*g,this._y=l*u*p-f*h*g,this._z=l*h*g+f*u*p,this._w=l*h*p-f*u*g;break;case"YXZ":this._x=f*h*p+l*u*g,this._y=l*u*p-f*h*g,this._z=l*h*g-f*u*p,this._w=l*h*p+f*u*g;break;case"ZXY":this._x=f*h*p-l*u*g,this._y=l*u*p+f*h*g,this._z=l*h*g+f*u*p,this._w=l*h*p-f*u*g;break;case"ZYX":this._x=f*h*p-l*u*g,this._y=l*u*p+f*h*g,this._z=l*h*g-f*u*p,this._w=l*h*p+f*u*g;break;case"YZX":this._x=f*h*p+l*u*g,this._y=l*u*p+f*h*g,this._z=l*h*g-f*u*p,this._w=l*h*p-f*u*g;break;case"XZY":this._x=f*h*p-l*u*g,this._y=l*u*p-f*h*g,this._z=l*h*g+f*u*p,this._w=l*h*p+f*u*g;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],p=t[10],f=i+a+p;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>p){let u=2*Math.sqrt(1+i-a-p);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>p){let u=2*Math.sqrt(1+a-i-p);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+p-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),p=2*(r*i-o*t);return this.x=t+c*l+o*p-a*h,this.y=i+c*h+a*l-r*p,this.z=s+c*p+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bc.copy(this).projectOnVector(e),this.sub(Bc)}reflect(e){return this.sub(Bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bc=new U,Hu=new Gn,He=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],p=i[7],f=i[2],u=i[5],g=i[8],y=s[0],d=s[3],m=s[6],v=s[1],_=s[4],M=s[7],A=s[2],S=s[5],x=s[8];return r[0]=o*y+a*v+c*A,r[3]=o*d+a*_+c*S,r[6]=o*m+a*M+c*x,r[1]=l*y+h*v+p*A,r[4]=l*d+h*_+p*S,r[7]=l*m+h*M+p*x,r[2]=f*y+u*v+g*A,r[5]=f*d+u*_+g*S,r[8]=f*m+u*M+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],p=h*o-a*l,f=a*c-h*r,u=l*r-o*c,g=t*p+i*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=p*y,e[1]=(s*l-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=f*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=u*y,e[7]=(i*c-l*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kc.makeScale(e,t)),this}rotate(e){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kc.makeRotation(-e)),this}translate(e,t){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kc=new He,Wu=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xu=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hp(){let n={enabled:!0,workingColorSpace:so,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[so]:{primaries:e,whitePoint:i,transfer:ro,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),n}var st=Hp();function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ks,Ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ks===void 0&&(Ks=oo("canvas")),Ks.width=e.width,Ks.height=e.height;let s=Ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ks}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Wi(t[i]/255)*255):t[i]=Wi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wp=0,mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Io(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zc(s[o].image)):r.push(zc(s[o]))}else r=zc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function zc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ga.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Xp=0,Gc=new U,en=class n extends wi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Mi,s=Mi,r=Qt,o=zs,a=ai,c=yn,l=n.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Io(),this.name="",this.source=new mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Oa:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Oa:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Eh;en.DEFAULT_ANISOTROPY=1;var vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],p=c[8],f=c[1],u=c[5],g=c[9],y=c[2],d=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(p-y)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+y)<.1&&Math.abs(g+d)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,M=(u+1)/2,A=(m+1)/2,S=(h+f)/4,x=(p+y)/4,T=(g+d)/4;return _>M&&_>A?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=S/i,r=x/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=S/s,r=T/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=T/r),this.set(i,s,r,t),this}let v=Math.sqrt((d-g)*(d-g)+(p-y)*(p-y)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(d-g)/v,this.y=(p-y)/v,this.z=(f-h)/v,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Va=class extends wi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new mr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Va{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ao=class extends en{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends en{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var at=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,c,l,h,p,f,u,g,y,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,p,f,u,g,y,d)}set(e,t,i,s,r,o,a,c,l,h,p,f,u,g,y,d){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=p,m[14]=f,m[3]=u,m[7]=g,m[11]=y,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/js.setFromMatrixColumn(e,0).length(),r=1/js.setFromMatrixColumn(e,1).length(),o=1/js.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=o*h,u=o*p,g=a*h,y=a*p;t[0]=c*h,t[4]=-c*p,t[8]=l,t[1]=u+g*l,t[5]=f-y*l,t[9]=-a*c,t[2]=y-f*l,t[6]=g+u*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,u=c*p,g=l*h,y=l*p;t[0]=f+y*a,t[4]=g*a-u,t[8]=o*l,t[1]=o*p,t[5]=o*h,t[9]=-a,t[2]=u*a-g,t[6]=y+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,u=c*p,g=l*h,y=l*p;t[0]=f-y*a,t[4]=-o*p,t[8]=g+u*a,t[1]=u+g*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,u=o*p,g=a*h,y=a*p;t[0]=c*h,t[4]=g*l-u,t[8]=f*l+y,t[1]=c*p,t[5]=y*l+f,t[9]=u*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,u=o*l,g=a*c,y=a*l;t[0]=c*h,t[4]=y-f*p,t[8]=g*p+u,t[1]=p,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*p+g,t[10]=f-y*p}else if(e.order==="XZY"){let f=o*c,u=o*l,g=a*c,y=a*l;t[0]=c*h,t[4]=-p,t[8]=l*h,t[1]=f*p+y,t[5]=o*h,t[9]=u*p-g,t[2]=g*p-u,t[6]=a*h,t[10]=y*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qp,e,Yp)}lookAt(e,t,i){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),is.crossVectors(i,bn),is.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),is.crossVectors(i,bn)),is.normalize(),na.crossVectors(bn,is),s[0]=is.x,s[4]=na.x,s[8]=bn.x,s[1]=is.y,s[5]=na.y,s[9]=bn.y,s[2]=is.z,s[6]=na.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],p=i[5],f=i[9],u=i[13],g=i[2],y=i[6],d=i[10],m=i[14],v=i[3],_=i[7],M=i[11],A=i[15],S=s[0],x=s[4],T=s[8],I=s[12],R=s[1],N=s[5],F=s[9],L=s[13],k=s[2],H=s[6],J=s[10],V=s[14],K=s[3],W=s[7],j=s[11],Se=s[15];return r[0]=o*S+a*R+c*k+l*K,r[4]=o*x+a*N+c*H+l*W,r[8]=o*T+a*F+c*J+l*j,r[12]=o*I+a*L+c*V+l*Se,r[1]=h*S+p*R+f*k+u*K,r[5]=h*x+p*N+f*H+u*W,r[9]=h*T+p*F+f*J+u*j,r[13]=h*I+p*L+f*V+u*Se,r[2]=g*S+y*R+d*k+m*K,r[6]=g*x+y*N+d*H+m*W,r[10]=g*T+y*F+d*J+m*j,r[14]=g*I+y*L+d*V+m*Se,r[3]=v*S+_*R+M*k+A*K,r[7]=v*x+_*N+M*H+A*W,r[11]=v*T+_*F+M*J+A*j,r[15]=v*I+_*L+M*V+A*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],p=e[6],f=e[10],u=e[14],g=e[3],y=e[7],d=e[11],m=e[15],v=c*u-l*f,_=a*u-l*p,M=a*f-c*p,A=o*u-l*h,S=o*f-c*h,x=o*p-a*h;return t*(y*v-d*_+m*M)-i*(g*v-d*A+m*S)+s*(g*_-y*A+m*x)-r*(g*M-y*S+d*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],p=e[9],f=e[10],u=e[11],g=e[12],y=e[13],d=e[14],m=e[15],v=t*a-i*o,_=t*c-s*o,M=t*l-r*o,A=i*c-s*a,S=i*l-r*a,x=s*l-r*c,T=h*y-p*g,I=h*d-f*g,R=h*m-u*g,N=p*d-f*y,F=p*m-u*y,L=f*m-u*d,k=v*L-_*F+M*N+A*R-S*I+x*T;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/k;return e[0]=(a*L-c*F+l*N)*H,e[1]=(s*F-i*L-r*N)*H,e[2]=(y*x-d*S+m*A)*H,e[3]=(f*S-p*x-u*A)*H,e[4]=(c*R-o*L-l*I)*H,e[5]=(t*L-s*R+r*I)*H,e[6]=(d*M-g*x-m*_)*H,e[7]=(h*x-f*M+u*_)*H,e[8]=(o*F-a*R+l*T)*H,e[9]=(i*R-t*F-r*T)*H,e[10]=(g*S-y*M+m*v)*H,e[11]=(p*M-h*S-u*v)*H,e[12]=(a*I-o*N-c*T)*H,e[13]=(t*N-i*I+s*T)*H,e[14]=(y*_-g*A-d*v)*H,e[15]=(h*A-p*_+f*v)*H,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,p=a+a,f=r*l,u=r*h,g=r*p,y=o*h,d=o*p,m=a*p,v=c*l,_=c*h,M=c*p,A=i.x,S=i.y,x=i.z;return s[0]=(1-(y+m))*A,s[1]=(u+M)*A,s[2]=(g-_)*A,s[3]=0,s[4]=(u-M)*S,s[5]=(1-(f+m))*S,s[6]=(d+v)*S,s[7]=0,s[8]=(g+_)*x,s[9]=(d-v)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=js.set(s[0],s[1],s[2]).length(),a=js.set(s[4],s[5],s[6]).length(),c=js.set(s[8],s[9],s[10]).length();r<0&&(o=-o),$n.copy(this);let l=1/o,h=1/a,p=1/c;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=p,$n.elements[9]*=p,$n.elements[10]*=p,t.setFromRotationMatrix($n),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=zn,c=!1){let l=this.elements,h=2*r/(t-e),p=2*r/(i-s),f=(t+e)/(t-e),u=(i+s)/(i-s),g,y;if(c)g=r/(o-r),y=o*r/(o-r);else if(a===zn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===dr)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=p,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=zn,c=!1){let l=this.elements,h=2/(t-e),p=2/(i-s),f=-(t+e)/(t-e),u=-(i+s)/(i-s),g,y;if(c)g=1/(o-r),y=o/(o-r);else if(a===zn)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===dr)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=p,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},js=new U,$n=new at,qp=new U(0,0,0),Yp=new U(1,1,1),is=new U,na=new U,bn=new U,qu=new at,Yu=new Gn,ni=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],p=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yu.setFromEuler(this),this.setFromQuaternion(Yu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var lo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zp=0,Zu=new U,Qs=new Gn,ki=new at,ia=new U,Kr=new U,Jp=new U,$p=new Gn,Ju=new U(1,0,0),$u=new U(0,1,0),Ku=new U(0,0,1),ju={type:"added"},Kp={type:"removed"},er={type:"childadded",child:null},Vc={type:"childremoved",child:null},Hc=!0,Wc=!0,xn=class n extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Io(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new ni,i=new Gn,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new He}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=Hc,this.matrixWorldAutoUpdate=Wc,this.matrixWorldNeedsUpdate=!1,this.layers=new lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(Ju,e)}rotateY(e){return this.rotateOnAxis($u,e)}rotateZ(e){return this.rotateOnAxis(Ku,e)}translateOnAxis(e,t){return Zu.copy(e).applyQuaternion(this.quaternion),this.position.add(Zu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ju,e)}translateY(e){return this.translateOnAxis($u,e)}translateZ(e){return this.translateOnAxis(Ku,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ia.copy(e):ia.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Kr,ia,this.up):ki.lookAt(ia,Kr,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(ki),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ju),er.child=e,this.dispatchEvent(er),er.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kp),Vc.child=e,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ju),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,e,Jp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,$p,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(e.shapes,p)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),p=o(e.shapes),f=o(e.skeletons),u=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wc=e}};xn.DEFAULT_UP=new U(0,1,0);var ti=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},jp={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let d=t.getJointPose(y,i),m=this._getHandJoint(l,y);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],f=h.position.distanceTo(p.position),u=.02,g=.005;l.inputState.pinching&&f>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ti;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Is={h:0,s:0,l:0};function Xc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=zp(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Xc(o,r,e+1/3),this.g=Xc(o,r,e),this.b=Xc(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function i(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let i=ed[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return st.workingToColorSpace(on.copy(this),e),Math.round(rt(on.r*255,0,255))*65536+Math.round(rt(on.g*255,0,255))*256+Math.round(rt(on.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(on.copy(this),t);let i=on.r,s=on.g,r=on.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=h<=.5?p/(o+a):p/(2-o-a),o){case i:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-i)/p+2;break;case r:c=(i-s)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Ut){st.workingToColorSpace(on.copy(this),e);let t=on.r,i=on.g,s=on.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(Is),Kn.s===0&&(Kn.h=Is.h),Is.s===0&&(Is.h=Kn.h);let i=Oc(Kn.h,Is.h,t),s=Oc(Kn.s,Is.s,t),r=Oc(Kn.l,Is.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Ze;Ze.NAMES=ed;var xr=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},jn=new U,zi=new U,qc=new U,Gi=new U,tr=new U,nr=new U,Qu=new U,Yc=new U,Zc=new U,Jc=new U,$c=new vt,Kc=new vt,jc=new vt,co=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),jn.subVectors(e,t),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){jn.subVectors(s,t),zi.subVectors(i,t),qc.subVectors(e,t);let o=jn.dot(jn),a=jn.dot(zi),c=jn.dot(qc),l=zi.dot(zi),h=zi.dot(qc),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,u=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-u-g,g,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gi.x),c.addScaledVector(o,Gi.y),c.addScaledVector(a,Gi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return $c.setScalar(0),Kc.setScalar(0),jc.setScalar(0),$c.fromBufferAttribute(e,t),Kc.fromBufferAttribute(e,i),jc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($c,r.x),o.addScaledVector(Kc,r.y),o.addScaledVector(jc,r.z),o}static isFrontFacing(e,t,i,s){return jn.subVectors(i,t),zi.subVectors(e,t),jn.cross(zi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),jn.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;tr.subVectors(s,i),nr.subVectors(r,i),Yc.subVectors(e,i);let c=tr.dot(Yc),l=nr.dot(Yc);if(c<=0&&l<=0)return t.copy(i);Zc.subVectors(e,s);let h=tr.dot(Zc),p=nr.dot(Zc);if(h>=0&&p<=h)return t.copy(s);let f=c*p-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(i).addScaledVector(tr,o);Jc.subVectors(e,r);let u=tr.dot(Jc),g=nr.dot(Jc);if(g>=0&&u<=g)return t.copy(r);let y=u*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(nr,a);let d=h*g-u*p;if(d<=0&&p-h>=0&&u-g>=0)return Qu.subVectors(r,s),a=(p-h)/(p-h+(u-g)),t.copy(s).addScaledVector(Qu,a);let m=1/(d+y+f);return o=y*m,a=f*m,t.copy(i).addScaledVector(tr,o).addScaledVector(nr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sa.copy(i.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(jr),ra.subVectors(this.max,jr),ir.subVectors(e.a,jr),sr.subVectors(e.b,jr),rr.subVectors(e.c,jr),!Qc(Qp,ir,sr,rr,ra)))return!1;ss.subVectors(sr,ir),rs.subVectors(rr,sr),Ps.subVectors(ir,rr);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ps.z,Ps.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ps.z,0,-Ps.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ps.y,Ps.x,0];return Qc(t,ir,sr,rr,ra)?(oa.crossVectors(ss,rs),t=[oa.x,oa.y,oa.z],Qc(t,ir,sr,rr,ra)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new U,new U,new U,new U,new U,new U,new U,new U],Qn=new U,sa=new Vn,ir=new U,sr=new U,rr=new U,ss=new U,rs=new U,Ps=new U,jr=new U,ra=new U,oa=new U,Ls=new U,Qp=[1,0,0,0,1,0,0,0,1];function Qc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ls.fromArray(n,r);let a=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),c=e.dot(Ls),l=t.dot(Ls),h=i.dot(Ls);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Bt=new U,aa=new Xe,em=0,An=class extends wi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jf,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=e!==void 0?zh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)aa.fromBufferAttribute(this,t),aa.applyMatrix3(e),this.setXY(t,aa.x,aa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vp(e,this.array)}};var _r=class extends An{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var yr=class extends An{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var yt=class extends An{constructor(e,t,i){super(new Float32Array(e),t,i)}},tm=new Vn,Qr=new U,eh=new U,as=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):tm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qr.subVectors(e,this.center);let t=Qr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Qr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qr.copy(e.center).add(eh)),this.expandByPoint(Qr.copy(e.center).sub(eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nm=0,kn=new at,th=new xn,or=new U,wn=new Vn,eo=new Vn,yi=new U,la=new U,ca=new U,_n=class n extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Io(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Op(e)?yr:_r)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,i){return kn.makeTranslation(e,t,i),this.applyMatrix4(kn),this}scale(e,t,i){return kn.makeScale(e,t,i),this.applyMatrix4(kn),this}lookAt(e){return th.lookAt(e),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(la.addVectors(this.boundingBox.min,wn.min),ca.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(la),this.boundingBox.expandByPoint(ca)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(la.addVectors(wn.min,eo.min),ca.addVectors(wn.max,eo.max),wn.expandByPoint(la),wn.expandByPoint(ca)):(wn.expandByPoint(eo.min),wn.expandByPoint(eo.max))}wn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)yi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(yi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)yi.fromBufferAttribute(a,l),c&&(or.fromBufferAttribute(e,l),yi.add(or)),s=Math.max(s,i.distanceToSquared(yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new An(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new U,c[I]=new U;let h=new U,p=new U,f=new U,u=new Xe,g=new Xe,y=new Xe,d=new U,m=new U;function v(I,R,N){l[I]=l[R]=l[N]=1,h.fromBufferAttribute(i,I),p.fromBufferAttribute(i,R),f.fromBufferAttribute(i,N),u.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),y.fromBufferAttribute(r,N),p.sub(h),f.sub(h),g.sub(u),y.sub(u);let F=1/(g.x*y.y-y.x*g.y);isFinite(F)&&(d.copy(p).multiplyScalar(y.y).addScaledVector(f,-g.y).multiplyScalar(F),m.copy(f).multiplyScalar(g.x).addScaledVector(p,-y.x).multiplyScalar(F),a[I].add(d),a[R].add(d),a[N].add(d),c[I].add(m),c[R].add(m),c[N].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,R=_.length;I<R;++I){let N=_[I],F=N.start,L=N.count;for(let k=F,H=Math.min(e.count,F+L);k<H;k+=3)v(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let M=new U,A=new U,S=new U,x=new U;function T(I){S.fromBufferAttribute(s,I),x.copy(S);let R=a[I];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),A.crossVectors(x,R);let F=A.dot(c[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,F)}for(let I=0,R=i.count;I<R;++I)l[I]&&T(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new An(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,p=new U;if(e)for(let f=0,u=e.count;f<u;f+=3){let g=e.getX(f+0),y=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,d),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,d),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(d,l.x,l.y,l.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yi.fromBufferAttribute(e,t),yi.normalize(),e.setXYZ(t,yi.x,yi.y,yi.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,p=a.normalized,f=new l.constructor(c.length*h),u=0,g=0;for(let y=0,d=c.length;y<d;y++){a.isInterleavedBufferAttribute?u=c[y]*a.data.stride+a.offset:u=c[y]*h;for(let m=0;m<h;m++)f[g++]=l[u++]}return new An(f,h,p)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,p=l.length;h<p;h++){let f=l[h],u=e(f,i);c.push(u)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,f=l.length;p<f;p++){let u=l[p];h.push(u.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],p=r[l];for(let f=0,u=p.length;f<u;f++)h.push(p[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nh=new U,im=new U,sm=new He,ei=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=nh.subVectors(i,t).cross(im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(nh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||sm.getNormalMatrix(e),s=this.coplanarPoint(nh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rm=0,ls=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Io(),this.name="",this.type="Material",this.blending=wr,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xh,this.blendDst=_h,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ei().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hi=new U,ih=new U,ha=new U,ua=new U,Wa=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ih.copy(e).add(t).multiplyScalar(.5),ha.copy(t).sub(e).normalize(),ua.copy(this.origin).sub(ih);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ha),a=ua.dot(this.direction),c=-ua.dot(ha),l=ua.lengthSq(),h=Math.abs(1-o*o),p,f,u,g;if(h>0)if(p=o*c-a,f=o*a-c,g=r*h,p>=0)if(f>=-g)if(f<=g){let y=1/h;p*=y,f*=y,u=p*(p+o*f+2*a)+f*(o*p+f+2*c)+l}else f=r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*c)+l;else f=-r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*c)+l;else f<=-g?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-c),r),u=-p*p+f*(f+2*c)+l):f<=g?(p=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-c),r),u=-p*p+f*(f+2*c)+l);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(ih).addScaledVector(ha,f),u}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);let i=Hi.dot(this.direction),s=Hi.dot(Hi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(e.min.z-f.z)*p,c=(e.max.z-f.z)*p):(a=(e.max.z-f.z)*p,c=(e.min.z-f.z)*p),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,p=e.x-o.x,f=e.y-o.y,u=e.z-o.z,g=t.x-o.x,y=t.y-o.y,d=t.z-o.z,m=i.x-o.x,v=i.y-o.y,_=i.z-o.z,M=Math.abs(c),A=Math.abs(l),S=Math.abs(h),x,T,I,R,N,F,L,k,H,J,V,K;if(M>=A&&M>=S?(I=c,F=p,H=g,K=m,c>=0?(x=l,T=h,R=f,N=u,L=y,k=d,J=v,V=_):(x=h,T=l,R=u,N=f,L=d,k=y,J=_,V=v)):A>=S?(I=l,F=f,H=y,K=v,l>=0?(x=h,T=c,R=u,N=p,L=d,k=g,J=_,V=m):(x=c,T=h,R=p,N=u,L=g,k=d,J=m,V=_)):(I=h,F=u,H=d,K=_,h>=0?(x=c,T=l,R=p,N=f,L=g,k=y,J=m,V=v):(x=l,T=c,R=f,N=p,L=y,k=g,J=v,V=m)),I===0)return null;let W=x/I,j=T/I,Se=1/I,Te=R-W*F,Qe=N-j*F,Z=L-W*H,ye=k-j*H,Ee=J-W*K,Ue=V-j*K,ve=Ee*ye-Ue*Z,qe=Te*Ue-Qe*Ee,Ft=Z*Qe-ye*Te;if(s){if(ve<0||qe<0||Ft<0)return null}else if((ve<0||qe<0||Ft<0)&&(ve>0||qe>0||Ft>0))return null;let Fe=ve+qe+Ft;if(Fe===0)return null;let pt=Se*(ve*F+qe*H+Ft*K);return(Fe>0?pt<0:pt>0)?null:this.at(pt/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ti=class extends ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ef=new at,Ds=new Wa,fa=new as,tf=new U,da=new U,pa=new U,ma=new U,nf=new U,sf=new U,rf=new U,ga=new Xe,xa=new Xe,_a=new Xe,sh=new vt,ya=new vt,of=new U,va=new U,Yt=class extends xn{constructor(e=new _n,t=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){ya.setScalar(0);for(let l=0,h=o.length;l<h;l++){let p=c[l];p!==0&&(sh.fromBufferAttribute(o[l],t),a?ya.addScaledVector(sh,p):ya.addScaledVector(sh.sub(i),p))}i.add(ya)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(r),Ds.copy(e.ray).recast(e.near),!(fa.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(fa,tf)===null||Ds.origin.distanceToSquared(tf)>(e.far-e.near)**2))&&(ef.copy(r).invert(),Ds.copy(e.ray).applyMatrix4(ef),!(i.boundingBox!==null&&Ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let d=f[g],m=o[d.materialIndex],v=Math.max(d.start,u.start),_=Math.min(a.count,Math.min(d.start+d.count,u.start+u.count));for(let M=v,A=_;M<A;M+=3){let S=a.getX(M),x=a.getX(M+1),T=a.getX(M+2);s=Ma(this,m,e,i,l,h,p,S,x,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let d=g,m=y;d<m;d+=3){let v=a.getX(d),_=a.getX(d+1),M=a.getX(d+2);s=Ma(this,o,e,i,l,h,p,v,_,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let d=f[g],m=o[d.materialIndex],v=Math.max(d.start,u.start),_=Math.min(c.count,Math.min(d.start+d.count,u.start+u.count));for(let M=v,A=_;M<A;M+=3){let S=M,x=M+1,T=M+2;s=Ma(this,m,e,i,l,h,p,S,x,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(c.count,u.start+u.count);for(let d=g,m=y;d<m;d+=3){let v=d,_=d+1,M=d+2;s=Ma(this,o,e,i,l,h,p,v,_,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function om(n,e,t,i,s,r,o,a){let c;if(e.side===pn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===gs,a),c===null)return null;va.copy(a),va.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(va);return l<t.near||l>t.far?null:{distance:l,point:va.clone(),object:n}}function Ma(n,e,t,i,s,r,o,a,c,l){n.getVertexAttribute("position",a,da),n.getVertexAttribute("position",c,pa),n.getVertexAttribute("position",l,ma);let h=om(n,e,t,i,da,pa,ma,of);if(h){let p=new U;co.getBarycoord(of,da,pa,ma,p),s&&(n.getVertexAttribute("uv",a,ga),n.getVertexAttribute("uv",c,xa),n.getVertexAttribute("uv",l,_a),h.uv=new Xe().addScaledVector(ga,p.x).addScaledVector(xa,p.y).addScaledVector(_a,p.z)),r&&(n.getVertexAttribute("uv1",a,ga),n.getVertexAttribute("uv1",c,xa),n.getVertexAttribute("uv1",l,_a),h.uv1=new Xe().addScaledVector(ga,p.x).addScaledVector(xa,p.y).addScaledVector(_a,p.z)),o&&(n.getVertexAttribute("normal",a,nf),n.getVertexAttribute("normal",c,sf),n.getVertexAttribute("normal",l,rf),h.normal=new U().addScaledVector(nf,p.x).addScaledVector(sf,p.y).addScaledVector(rf,p.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new U,materialIndex:0};co.getNormal(da,pa,ma,f.normal),h.face=f,h.barycoord=p}return h}var ho=class extends en{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Ct,h=Ct,p,f){super(null,o,a,c,l,h,s,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vr=class extends An{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ar=new at,af=new at,Sa=[],lf=new Vn,am=new at,to=new Yt,no=new as,uo=class extends Yt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,am)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ar),lf.copy(e.boundingBox).applyMatrix4(ar),this.boundingBox.union(lf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ar),no.copy(e.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(no)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(i),e.ray.intersectsSphere(no)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),af.multiplyMatrices(i,ar),to.matrixWorld=af,to.raycast(e,Sa);for(let o=0,a=Sa.length;o<a;o++){let c=Sa[o];c.instanceId=r,c.object=this,t.push(c)}Sa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ho(new Float32Array(s*this.count),s,this.count,fl,mn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ns=new as,lm=new Xe(.5,.5),ba=new U,cs=class{constructor(e=new ei,t=new ei,i=new ei,s=new ei,r=new ei,o=new ei){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],p=r[5],f=r[6],u=r[7],g=r[8],y=r[9],d=r[10],m=r[11],v=r[12],_=r[13],M=r[14],A=r[15];if(s[0].setComponents(l-o,u-h,m-g,A-v).normalize(),s[1].setComponents(l+o,u+h,m+g,A+v).normalize(),s[2].setComponents(l+a,u+p,m+y,A+_).normalize(),s[3].setComponents(l-a,u-p,m-y,A-_).normalize(),i)s[4].setComponents(c,f,d,M).normalize(),s[5].setComponents(l-c,u-f,m-d,A-M).normalize();else if(s[4].setComponents(l-c,u-f,m-d,A-M).normalize(),t===zn)s[5].setComponents(l+c,u+f,m+d,A+M).normalize();else if(t===dr)s[5].setComponents(c,f,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);let t=lm.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ba.x=s.normal.x>0?e.max.x:e.min.x,ba.y=s.normal.y>0?e.max.y:e.min.y,ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cf=new at,Xa=class n{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];cf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new cs),i[s].setFromProjectionMatrix(cf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new cs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var fo=class extends en{constructor(e=[],t=qi,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ii=class extends en{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends en{constructor(e,t,i=ri,s,r,o,a=Ct,c=Ct,l,h=bi,p=1){if(h!==bi&&h!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},po=class extends Xi{constructor(e,t=ri,i=qi,s,r,o=Ct,a=Ct,c,l=bi){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mo=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ai=class n extends _n{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],p=[],f=0,u=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(p,2));function g(y,d,m,v,_,M,A,S,x,T,I){let R=M/x,N=A/T,F=M/2,L=A/2,k=S/2,H=x+1,J=T+1,V=0,K=0,W=new U;for(let j=0;j<J;j++){let Se=j*N-L;for(let Te=0;Te<H;Te++){let Qe=Te*R-F;W[y]=Qe*v,W[d]=Se*_,W[m]=k,l.push(W.x,W.y,W.z),W[y]=0,W[d]=0,W[m]=S>0?1:-1,h.push(W.x,W.y,W.z),p.push(Te/x),p.push(1-j/T),V+=1}}for(let j=0;j<T;j++)for(let Se=0;Se<x;Se++){let Te=f+Se+H*j,Qe=f+Se+H*(j+1),Z=f+(Se+1)+H*(j+1),ye=f+(Se+1)+H*j;c.push(Te,Qe,ye),c.push(Qe,Z,ye),K+=6}a.addGroup(u,K,I),u+=K,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var hs=class n extends _n{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],f=[],u=[],g=0,y=[],d=i/2,m=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new yt(p,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(u,2));function v(){let M=new U,A=new U,S=0,x=(t-e)/i;for(let T=0;T<=r;T++){let I=[],R=T/r,N=R*(t-e)+e;for(let F=0;F<=s;F++){let L=F/s,k=L*c+a,H=Math.sin(k),J=Math.cos(k);A.x=N*H,A.y=-R*i+d,A.z=N*J,p.push(A.x,A.y,A.z),M.set(H,x,J).normalize(),f.push(M.x,M.y,M.z),u.push(L,1-R),I.push(g++)}y.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let R=y[I][T],N=y[I+1][T],F=y[I+1][T+1],L=y[I][T+1];(e>0||I!==0)&&(h.push(R,N,L),S+=3),(t>0||I!==r-1)&&(h.push(N,F,L),S+=3)}l.addGroup(m,S,0),m+=S}function _(M){let A=g,S=new Xe,x=new U,T=0,I=M===!0?e:t,R=M===!0?1:-1;for(let F=1;F<=s;F++)p.push(0,d*R,0),f.push(0,R,0),u.push(.5,.5),g++;let N=g;for(let F=0;F<=s;F++){let k=F/s*c+a,H=Math.cos(k),J=Math.sin(k);x.x=I*J,x.y=d*R,x.z=I*H,p.push(x.x,x.y,x.z),f.push(0,R,0),S.x=H*.5+.5,S.y=J*.5*R+.5,u.push(S.x,S.y),g++}for(let F=0;F<s;F++){let L=A+F,k=N+F;M===!0?h.push(k,k+1,L):h.push(k+1,k,L),T+=3}l.addGroup(m,T,M===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Us=class n extends hs{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qa=class n extends _n{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new yt(r,3)),this.setAttribute("normal",new yt(r.slice(),3)),this.setAttribute("uv",new yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new U,M=new U,A=new U;for(let S=0;S<t.length;S+=3)u(t[S+0],_),u(t[S+1],M),u(t[S+2],A),c(_,M,A,v)}function c(v,_,M,A){let S=A+1,x=[];for(let T=0;T<=S;T++){x[T]=[];let I=v.clone().lerp(M,T/S),R=_.clone().lerp(M,T/S),N=S-T;for(let F=0;F<=N;F++)F===0&&T===S?x[T][F]=I:x[T][F]=I.clone().lerp(R,F/N)}for(let T=0;T<S;T++)for(let I=0;I<2*(S-T)-1;I++){let R=Math.floor(I/2);I%2===0?(f(x[T][R+1]),f(x[T+1][R]),f(x[T][R])):(f(x[T][R+1]),f(x[T+1][R+1]),f(x[T+1][R]))}}function l(v){let _=new U;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(v),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let v=new U;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let M=d(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;o.push(M,1-A)}g(),p()}function p(){for(let v=0;v<o.length;v+=6){let _=o[v+0],M=o[v+2],A=o[v+4],S=Math.max(_,M,A),x=Math.min(_,M,A);S>.9&&x<.1&&(_<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function u(v,_){let M=v*3;_.x=e[M+0],_.y=e[M+1],_.z=e[M+2]}function g(){let v=new U,_=new U,M=new U,A=new U,S=new Xe,x=new Xe,T=new Xe;for(let I=0,R=0;I<r.length;I+=9,R+=6){v.set(r[I+0],r[I+1],r[I+2]),_.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),S.set(o[R+0],o[R+1]),x.set(o[R+2],o[R+3]),T.set(o[R+4],o[R+5]),A.copy(v).add(_).add(M).divideScalar(3);let N=d(A);y(S,R+0,v,N),y(x,R+2,_,N),y(T,R+4,M,N)}}function y(v,_,M,A){A<0&&v.x===1&&(o[_]=v.x-1),M.x===0&&M.z===0&&(o[_]=A/2/Math.PI+.5)}function d(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},go=class n extends qa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var si=class n extends _n{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,p=e/a,f=t/c,u=[],g=[],y=[],d=[];for(let m=0;m<h;m++){let v=m*f-o;for(let _=0;_<l;_++){let M=_*p-r;g.push(M,-v,0),y.push(0,0,1),d.push(_/a),d.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let _=v+l*m,M=v+l*(m+1),A=v+1+l*(m+1),S=v+1+l*m;u.push(_,M,S),u.push(M,A,S)}this.setIndex(u),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(y,3)),this.setAttribute("uv",new yt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var xo=class n extends _n{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],p=new U,f=new U,u=[],g=[],y=[],d=[];for(let m=0;m<=i;m++){let v=[],_=m/i,M=o+_*a,A=e*Math.cos(M),S=Math.sqrt(e*e-A*A),x=0;m===0&&o===0?x=.5/t:m===i&&c===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let I=T/t,R=s+I*r;p.x=-S*Math.cos(R),p.y=A,p.z=S*Math.sin(R),g.push(p.x,p.y,p.z),f.copy(p).normalize(),y.push(f.x,f.y,f.z),d.push(I+x,1-_),v.push(l++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let _=h[m][v+1],M=h[m][v],A=h[m+1][v],S=h[m+1][v+1];(m!==0||o>0)&&u.push(_,M,S),(m!==i-1||c<Math.PI)&&u.push(M,A,S)}this.setIndex(u),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(y,3)),this.setAttribute("uv",new yt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _o=class n extends _n{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],p=[],f=new U,u=new U,g=new U;for(let y=0;y<=i;y++){let d=o+y/i*a;for(let m=0;m<=s;m++){let v=m/s*r;u.x=(e+t*Math.cos(d))*Math.cos(v),u.y=(e+t*Math.cos(d))*Math.sin(v),u.z=t*Math.sin(d),l.push(u.x,u.y,u.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),g.subVectors(u,f).normalize(),h.push(g.x,g.y,g.z),p.push(m/s),p.push(y/i)}}for(let y=1;y<=i;y++)for(let d=1;d<=s;d++){let m=(s+1)*y+d-1,v=(s+1)*(y-1)+d-1,_=(s+1)*(y-1)+d,M=(s+1)*y+d;c.push(m,v,M),c.push(v,_,M)}this.setIndex(c),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Vs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(hf(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(hf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function an(n){let e={};for(let t=0;t<n.length;t++){let i=Vs(n[t]);for(let s in i)e[s]=i[s]}return e}function hf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function cm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var td={clone:Vs,merge:an},hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=cm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new He().fromArray(s.value);break;case"m4":this.uniforms[i].value=new at().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ya=class extends Hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},us=class extends ls{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Za=class extends ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ja=class extends ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function wa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var fs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$a=class extends fs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ah,endingEnd:ah}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lh:r=e,a=2*t-i;break;case ch:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case lh:o=e,c=2*i-t;break;case ch:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(i-t)/(s-t),y=g*g,d=y*g,m=-f*d+2*f*y-f*g,v=(1+f)*d+(-1.5-2*f)*y+(-.5+f)*g+1,_=(-1-u)*d+(1.5+u)*y+.5*g,M=u*d-u*y;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+v*o[l+A]+_*o[c+A]+M*o[p+A];return r}},Ka=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),p=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*p+o[c+f]*h;return r}},ja=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qa=class extends fs{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let g=(i-t)/(s-t),y=1-g;for(let d=0;d!==a;++d)r[d]=o[l+d]*y+o[c+d]*g;return r}let f=a*2,u=e-1;for(let g=0;g!==a;++g){let y=o[l+g],d=o[c+g],m=u*f+g*2,v=p[m],_=p[m+1],M=e*f+g*2,A=h[M],S=h[M+1],x=dm(i,t,v,A,s);r[g]=nd(x,y,_,S,d)}return r}};function nd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function fm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function dm(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=nd(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let c=fm(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Rn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lr(t,this.TimeBufferType),this.values=lr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:lr(e.times,Array),values:lr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),wa(e.settings)&&(i.settings={inTangents:lr(e.settings.inTangents,Array),outTangents:lr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case io:t=this.InterpolantFactoryMethodDiscrete;break;case ka:t=this.InterpolantFactoryMethodLinear;break;case Ra:t=this.InterpolantFactoryMethodSmooth;break;case oh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ve("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;wa(this.settings)&&(uf(this.settings.inTangents,e),uf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;wa(this.settings)&&(ff(this.settings.inTangents,e),ff(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){ke("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){ke("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&kp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ke("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ra,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let p=a*i,f=p-i,u=p+i;for(let g=0;g!==i;++g){let y=t[p+g];if(y!==t[f+g]||y!==t[u+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let p=a*i,f=o*i;for(let u=0;u!==i;++u)t[f+u]=t[p+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,wa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ff(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=ka;var ds=class extends Rn{constructor(e,t,i){super(e,t,i)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=io;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}};el.prototype.ValueTypeName="color";var tl=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}};tl.prototype.ValueTypeName="number";var nl=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Gn.slerpFlat(r,0,o,l-a,o,l,c);return r}},yo=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Rn{constructor(e,t,i){super(e,t,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=io;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}};il.prototype.ValueTypeName="vector";var sl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=l.length;p<f;p+=2){let u=l[p],g=l[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},id=new sl,rl=class{constructor(e){this.manager=e!==void 0?e:id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var vo=class extends xn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Mr=class extends vo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rh=new at,df=new U,pf=new U,ol=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;df.setFromMatrixPosition(e.matrixWorld),t.position.copy(df),pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){rh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(rh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===dr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ta=new U,Aa=new Gn,vi=new U,Mo=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ta,Aa,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Aa,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Ta,Aa,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Aa,vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},os=new U,mf=new Xe,gf=new Xe,Tn=class extends Mo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=za*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return za*2*Math.atan(Math.tan(Fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,mf,gf),t.subVectors(gf,mf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ms=class extends Mo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hh=class extends ol{constructor(){super(new ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fs=class extends vo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new hh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var cr=-90,hr=1,Sr=class extends xn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(cr,hr,e,t);s.layers=this.layers,this.add(s);let r=new Tn(cr,hr,e,t);r.layers=this.layers,this.add(r);let o=new Tn(cr,hr,e,t);o.layers=this.layers,this.add(o);let a=new Tn(cr,hr,e,t);a.layers=this.layers,this.add(a);let c=new Tn(cr,hr,e,t);c.layers=this.layers,this.add(c);let l=new Tn(cr,hr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,f,u),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},al=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Vh="\\[\\]\\.:\\/",pm=new RegExp("["+Vh+"]","g"),Hh="[^"+Vh+"]",mm="[^"+Vh.replace("\\.","")+"]",gm=/((?:WC+[\/:])*)/.source.replace("WC",Hh),xm=/(WCOD+)?/.source.replace("WCOD",mm),_m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),ym=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),vm=new RegExp("^"+gm+xm+_m+ym+"$"),Mm=["material","materials","bones","map"],Ea=["__proto__","constructor","prototype"],uh=class{constructor(e,t,i){let s=i||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pm,"")}static parseTrackName(e){let t=vm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Mm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ea.includes(i)||Ea.includes(t.objectIndex)||Ea.includes(s)||Ea.includes(r)){ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=uh;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nv=new Float32Array(1);var fh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Wh(n,e,t,i){let s=Sm(i);switch(t){case Dh:return n*e;case fl:return n*e/s.components*s.byteLength;case dl:return n*e/s.components*s.byteLength;case _s:return n*e*2/s.components*s.byteLength;case pl:return n*e*2/s.components*s.byteLength;case Nh:return n*e*3/s.components*s.byteLength;case ai:return n*e*4/s.components*s.byteLength;case ml:return n*e*4/s.components*s.byteLength;case wo:case To:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ao:case Eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xl:case yl:return Math.max(n,16)*Math.max(e,8)/4;case gl:case _l:return Math.max(n,8)*Math.max(e,8)/2;case vl:case Ml:case bl:case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sl:case Ro:case Tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Il:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case kl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case zl:case Gl:case Vl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Hl:case Wl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Co:case Xl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sm(n){switch(n){case yn:case Ch:return{byteLength:1,components:1};case Tr:case Ih:case oi:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case ri:case cl:case mn:return{byteLength:4,components:1};case Ph:case Lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Td(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Im(n){let e=new WeakMap;function t(c,l){let h=c.array,p=c.usage,f=h.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,h,p),c.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,h){let p=l.array,f=l.updateRanges;if(n.bindBuffer(h,c),f.length===0)n.bufferSubData(h,0,p);else{f.sort(s);let u=0;for(let g=1;g<f.length;g++){let y=f[u],d=f[g];d.start<=y.start+y.count+1?y.count=Math.max(y.count,d.start+d.count-y.start):(++u,f[u]=d)}f.length=u+1;for(let g=0,y=f.length;g<y;g++){let d=f[g];n.bufferSubData(h,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=e.get(c);(!p||p.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lm=`#ifdef USE_ALPHAHASH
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
#endif`,Dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Om=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,km=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,zm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Xm=`#ifdef USE_BUMPMAP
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,e0=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,t0=`vec3 transformedNormal = objectNormal;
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
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o0="gl_FragColor = linearToOutputTexel( gl_FragColor );",a0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,d0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,S0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,b0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,R0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,C0=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,I0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,P0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,D0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z0=`#if defined( USE_POINTS_UV )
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
#endif`,G0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,X0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,J0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Q0=`#ifdef USE_NORMALMAP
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
#endif`,eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,mg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,_g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bg=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,wg=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Tg=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pg=`uniform sampler2D t2D;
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,Og=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Bg=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,kg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hg=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wg=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,Xg=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,qg=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,Yg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Zg=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,Jg=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,$g=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,Kg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jg=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,Qg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,ex=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,tx=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,nx=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,ix=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,sx=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,rx=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,ox=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,ax=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,lx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,cx=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,$e={alphahash_fragment:Pm,alphahash_pars_fragment:Lm,alphamap_fragment:Dm,alphamap_pars_fragment:Nm,alphatest_fragment:Um,alphatest_pars_fragment:Fm,aomap_fragment:Om,aomap_pars_fragment:Bm,batching_pars_vertex:km,batching_vertex:zm,begin_vertex:Gm,beginnormal_vertex:Vm,bsdfs:Hm,iridescence_fragment:Wm,bumpmap_pars_fragment:Xm,clipping_planes_fragment:qm,clipping_planes_pars_fragment:Ym,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:Jm,color_fragment:$m,color_pars_fragment:Km,color_pars_vertex:jm,color_vertex:Qm,common:e0,defaultnormal_vertex:t0,displacementmap_pars_vertex:n0,displacementmap_vertex:i0,emissivemap_fragment:s0,emissivemap_pars_fragment:r0,colorspace_fragment:o0,colorspace_pars_fragment:a0,envmap_fragment:l0,envmap_common_pars_fragment:c0,envmap_pars_fragment:h0,envmap_pars_vertex:u0,envmap_physical_pars_fragment:S0,envmap_vertex:f0,fog_vertex:d0,fog_pars_vertex:p0,fog_fragment:m0,fog_pars_fragment:g0,gradientmap_pars_fragment:x0,lightmap_pars_fragment:_0,lights_lambert_fragment:y0,lights_lambert_pars_fragment:v0,lights_pars_begin:M0,lights_toon_fragment:b0,lights_toon_pars_fragment:w0,lights_phong_fragment:T0,lights_phong_pars_fragment:A0,lights_physical_fragment:E0,lights_physical_pars_fragment:R0,lights_fragment_begin:C0,lights_fragment_maps:I0,lights_fragment_end:P0,lightprobes_pars_fragment:L0,logdepthbuf_fragment:D0,logdepthbuf_pars_fragment:N0,logdepthbuf_pars_vertex:U0,logdepthbuf_vertex:F0,map_fragment:O0,map_pars_fragment:B0,map_particle_fragment:k0,map_particle_pars_fragment:z0,metalnessmap_fragment:G0,metalnessmap_pars_fragment:V0,morphinstance_vertex:H0,morphcolor_vertex:W0,morphnormal_vertex:X0,morphtarget_pars_vertex:q0,morphtarget_vertex:Y0,normal_fragment_begin:Z0,normal_fragment_maps:J0,normal_pars_fragment:$0,normal_pars_vertex:K0,normal_vertex:j0,normalmap_pars_fragment:Q0,clearcoat_normal_fragment_begin:eg,clearcoat_normal_fragment_maps:tg,clearcoat_pars_fragment:ng,iridescence_pars_fragment:ig,opaque_fragment:sg,packing:rg,premultiplied_alpha_fragment:og,project_vertex:ag,dithering_fragment:lg,dithering_pars_fragment:cg,roughnessmap_fragment:hg,roughnessmap_pars_fragment:ug,shadowmap_pars_fragment:fg,shadowmap_pars_vertex:dg,shadowmap_vertex:pg,shadowmask_pars_fragment:mg,skinbase_vertex:gg,skinning_pars_vertex:xg,skinning_vertex:_g,skinnormal_vertex:yg,specularmap_fragment:vg,specularmap_pars_fragment:Mg,tonemapping_fragment:Sg,tonemapping_pars_fragment:bg,transmission_fragment:wg,transmission_pars_fragment:Tg,uv_pars_fragment:Ag,uv_pars_vertex:Eg,uv_vertex:Rg,worldpos_vertex:Cg,background_vert:Ig,background_frag:Pg,backgroundCube_vert:Lg,backgroundCube_frag:Dg,cube_vert:Ng,cube_frag:Ug,depth_vert:Fg,depth_frag:Og,distance_vert:Bg,distance_frag:kg,equirect_vert:zg,equirect_frag:Gg,linedashed_vert:Vg,linedashed_frag:Hg,meshbasic_vert:Wg,meshbasic_frag:Xg,meshlambert_vert:qg,meshlambert_frag:Yg,meshmatcap_vert:Zg,meshmatcap_frag:Jg,meshnormal_vert:$g,meshnormal_frag:Kg,meshphong_vert:jg,meshphong_frag:Qg,meshphysical_vert:ex,meshphysical_frag:tx,meshtoon_vert:nx,meshtoon_frag:ix,points_vert:sx,points_frag:rx,shadow_vert:ox,shadow_frag:ax,sprite_vert:lx,sprite_frag:cx},Do=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new fo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ai(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:Bs});r.uniforms.tEquirect.value=t;let o=new Yt(s,r),a=t.minFilter;return t.minFilter===zs&&(t.minFilter=Qt),new Sr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},$l=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sr(1,10,null),this._boxMesh=new Yt(new Ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===qi||e.mapping===xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=rd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Kl(n,e,t){return new Do(n,{minFilter:zs,generateMipmaps:e,type:oi,colorSpace:so,depthBuffer:t})}function Er(n,e,t){return new Hn({name:n,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:pn,blending:Bs,depthTest:!1,depthWrite:!1})}function sd(n){return Er(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function rd(n){return Er(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hx=256,od=256,ux=512,Yh=class{constructor(e){this._cubeMapGenerator=new $l(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Yl(6/r),16),hx),a=Math.min(2*o,od),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Kl(o,!1,!1),i.texture.minFilter=Qt);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=fx());let f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(p.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===qi||e.mapping===xs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Yl(s),od),ux);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Kl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function fx(){return Er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var _e={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Ii={basic:{uniforms:an([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:an([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:an([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:an([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:an([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ze(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:an([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:an([_e.points,_e.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:an([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:an([_e.common,_e.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:an([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:an([_e.sprite,_e.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:an([_e.common,_e.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:an([_e.lights,_e.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Ii.physical={uniforms:an([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Zl={r:0,b:0,g:0},dx=new at,Ad=new He;Ad.set(-1,0,0,0,1,0,0,0,1);function px(n,e,t,i,s,r){let o=new Ze(0),a=s===!0?0:1,c,l,h=null,p=0,f=null,u=new WeakMap,g=null;function y(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let x=S.mapping;(x===qi||x===xs||x===So||x===bo)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=d(A):S=e.get(S)}return S}function d(A){let S=A.background,x=u.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(A,x));let T=A.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==T){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Yh(n)),x.renderTarget=g.fromTexture(S,T,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function m(A){let S=!1,x=y(A);x===null?_(o,a):x&&x.isColor&&(_(x,1),S=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(A,S){let x=y(S);x&&x.isCubeTexture?(l===void 0&&(l=new Yt(new Ai(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Vs(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(dx.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ad),l.material.toneMapped=st.getTransfer(x.colorSpace)!==dt,(h!==x||p!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,p=x.version,f=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Yt(new si(2,2),new Hn({name:"BackgroundMaterial",uniforms:Vs(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=st.getTransfer(x.colorSpace)!==dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,p=x.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function _(A,S){A.getRGB(Zl,Gh(n)),t.buffers.color.setClear(Zl.r,Zl.g,Zl.b,S,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(A,S=1){o.set(A),a=S,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,_(o,a)},render:m,addToRenderList:v,dispose:M}}function mx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(N,F,L,k,H){let J=!1,V=p(N,k,L,F);r!==V&&(r=V,l(r.object)),J=u(N,k,L,H),J&&g(N,k,L,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,M(N,F,L,k),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return n.createVertexArray()}function l(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function p(N,F,L,k){let H=k.wireframe===!0,J=i[F.id];J===void 0&&(J={},i[F.id]=J);let V=N.isInstancedMesh===!0?N.id:0,K=J[V];K===void 0&&(K={},J[V]=K);let W=K[L.id];W===void 0&&(W={},K[L.id]=W);let j=W[H];return j===void 0&&(j=f(c()),W[H]=j),j}function f(N){let F=[],L=[],k=[];for(let H=0;H<t;H++)F[H]=0,L[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:k,object:N,attributes:{},index:null}}function u(N,F,L,k){let H=r.attributes,J=F.attributes,V=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let Se=H[W],Te=J[W];if(Te===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(Te=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(Te=N.instanceColor)),Se===void 0||Se.attribute!==Te||Te&&Se.data!==Te.data)return!0;V++}return r.attributesNum!==V||r.index!==k}function g(N,F,L,k){let H={},J=F.attributes,V=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let Se=J[W];Se===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(Se=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(Se=N.instanceColor));let Te={};Te.attribute=Se,Se&&Se.data&&(Te.data=Se.data),H[W]=Te,V++}r.attributes=H,r.attributesNum=V,r.index=k}function y(){let N=r.newAttributes;for(let F=0,L=N.length;F<L;F++)N[F]=0}function d(N){m(N,0)}function m(N,F){let L=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;L[N]=1,k[N]===0&&(n.enableVertexAttribArray(N),k[N]=1),H[N]!==F&&(n.vertexAttribDivisor(N,F),H[N]=F)}function v(){let N=r.newAttributes,F=r.enabledAttributes;for(let L=0,k=F.length;L<k;L++)F[L]!==N[L]&&(n.disableVertexAttribArray(L),F[L]=0)}function _(N,F,L,k,H,J,V){V===!0?n.vertexAttribIPointer(N,F,L,H,J):n.vertexAttribPointer(N,F,L,k,H,J)}function M(N,F,L,k){y();let H=k.attributes,J=L.getAttributes(),V=F.defaultAttributeValues;for(let K in J){let W=J[K];if(W.location>=0){let j=H[K];if(j===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){let Se=j.normalized,Te=j.itemSize,Qe=e.get(j);if(Qe===void 0)continue;let Z=Qe.buffer,ye=Qe.type,Ee=Qe.bytesPerElement,Ue=ye===n.INT||ye===n.UNSIGNED_INT||j.gpuType===cl;if(j.isInterleavedBufferAttribute){let ve=j.data,qe=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Ft=j.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Fe=0;Fe<W.locationSize;Fe++)m(W.location+Fe,ve.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Fe=0;Fe<W.locationSize;Fe++)d(W.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Fe=0;Fe<W.locationSize;Fe++)_(W.location+Fe,Te/W.locationSize,ye,Se,qe*Ee,(Ft+Te/W.locationSize*Fe)*Ee,Ue)}else{if(j.isInstancedBufferAttribute){for(let ve=0;ve<W.locationSize;ve++)m(W.location+ve,j.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ve=0;ve<W.locationSize;ve++)d(W.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ve=0;ve<W.locationSize;ve++)_(W.location+ve,Te/W.locationSize,ye,Se,Te*Ee,Te/W.locationSize*ve*Ee,Ue)}}else if(V!==void 0){let Se=V[K];if(Se!==void 0)switch(Se.length){case 2:n.vertexAttrib2fv(W.location,Se);break;case 3:n.vertexAttrib3fv(W.location,Se);break;case 4:n.vertexAttrib4fv(W.location,Se);break;default:n.vertexAttrib1fv(W.location,Se)}}}}v()}function A(){I();for(let N in i){let F=i[N];for(let L in F){let k=F[L];for(let H in k){let J=k[H];for(let V in J)h(J[V].object),delete J[V];delete k[H]}}delete i[N]}}function S(N){if(i[N.id]===void 0)return;let F=i[N.id];for(let L in F){let k=F[L];for(let H in k){let J=k[H];for(let V in J)h(J[V].object),delete J[V];delete k[H]}}delete i[N.id]}function x(N){for(let F in i){let L=i[F];for(let k in L){let H=L[k];if(H[N.id]===void 0)continue;let J=H[N.id];for(let V in J)h(J[V].object),delete J[V];delete H[N.id]}}}function T(N){for(let F in i){let L=i[F],k=N.isInstancedMesh===!0?N.id:0,H=L[k];if(H!==void 0){for(let J in H){let V=H[J];for(let K in V)h(V[K].object),delete V[K];delete H[J]}delete L[k],Object.keys(L).length===0&&delete i[F]}}}function I(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:d,disableUnusedAttributes:v}}function gx(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let u=0;u<h;u++)f+=l[u];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function xx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ai&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==yn&&x!==mn&&!T&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ve("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,maxSamples:A,samples:S}}function _x(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ei,a=new He,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let u=p.length!==0||f||i!==0||s;return s=f,i=p.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=h(p,f,0)},this.setState=function(p,f,u){let g=p.clippingPlanes,y=p.clipIntersection,d=p.clipShadows,m=n.get(p);if(!s||g===null||g.length===0||r&&!d)r?h(null):l();else{let v=r?0:i,_=v*4,M=m.clippingState||null;c.value=M,M=h(g,f,_,u);for(let A=0;A!==_;++A)M[A]=t[A];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,f,u,g){let y=p!==null?p.length:0,d=null;if(y!==0){if(d=c.value,g!==!0||d===null){let m=u+y*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(d===null||d.length<m)&&(d=new Float32Array(m));for(let _=0,M=u;_!==y;++_,M+=4)o.copy(p[_]).applyMatrix4(v,a),o.normal.toArray(d,M),d[M+3]=o.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,d}}var ad=256,yx=3,vx=20,Ed=256,Rd=16,Mx=3,Sx=new U,bx=new Ze,jl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $l(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Sx}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,f=c.autoClearColor,u=c.autoClearDepth,g=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(bx));let d=new Sr(i,s,h);return d.position.copy(a),d.update(c,e),c.autoClear=p,c.autoClearColor=f,c.autoClearDepth=u,c.autoClearStencil=g,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ad,Yl(e))}_fromTexture(e,t){e.mapping===qi||e.mapping===xs?this._setSize(e.image.length===0?ad:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Kl(e,!1,!1),i=Math.log2(e)-yx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=wx(),this._integrationMaterial=Tx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Rd);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Mx)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Ed*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ax());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function wx(){return Er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ed}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Tx(){return Er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ax(){return Er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ex(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===So||u===bo)if(e.has(f)){let g=e.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let y=new Do(g.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",l),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===So||u===bo,y=u===qi||u===xs;if(g||y){let d=t.get(f),m=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new jl(n)),d=g?i.fromEquirectangular(f,d):i.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),d.texture;if(d!==void 0)return d.texture;{let v=f.image;return g&&v&&v.height>0||y&&v&&c(v)?(i===null&&(i=new jl(n)),d=g?i.fromEquirectangular(f):i.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function a(f,u){return u===So?f.mapping=qi:u===bo&&(f.mapping=xs),f}function c(f){let u=0,g=6;for(let y=0;y<g;y++)f[y]!==void 0&&u++;return u===g}function l(f){let u=f.target;u.removeEventListener("dispose",l);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function Rx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Si("WebGLRenderer: "+i+" extension not supported."),s}}}function Cx(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let d in g.attributes)e.remove(g.attributes[d]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(g){let y=g.attributes;for(let d in y)e.update(y[d],n.ARRAY_BUFFER)}function p(g){let y=g.index,d=g.attributes.position,m=0;if(d===void 0)return;let v=y!==null?y.count:d.count-1,_=d.count>=65535?yr:_r,M=new _(Math.ceil(v/3)*6,1),A=M.array;if(y!==null){let x=y.array;m=y.version;for(let T=0,I=0;T<v;T+=3){let R=x[T+0],N=x[T+1],F=x[T+2];A[I++]=R,A[I++]=N,A[I++]=N,A[I++]=F,A[I++]=F,A[I++]=R}}else{m=d.version;for(let x=0,T=0;x<v;x+=3){let I=x+0,R=x+1,N=x+2;A[T++]=I,A[T++]=R,A[T++]=R,A[T++]=N,A[T++]=N,A[T++]=I}}M.version=m;let S=r.get(g);S&&e.remove(S),r.set(g,M)}function f(g){let y=r.get(g);if(y){let d=g.index;d!==null&&y.version<d.version&&p(g)}else p(g);return r.get(g)}function u(){for(let g in s){let y=s[g].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:f,dispose:u}}function Ix(n,e,t){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,f){n.drawElements(i,f,r,p*o),t.update(f,i,1)}function l(p,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,p*o,u),t.update(f,i,u))}function h(p,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,u);let y=0;for(let d=0;d<u;d++)y+=f[d];t.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Px(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Lx(n,e,t){let i=new WeakMap,s=new vt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==p){let I=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;u===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let M=a.attributes.position.count*_,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*A*4*p),x=new ao(S,M,A,p);x.type=mn,x.needsUpdate=!0;let T=_*4;for(let R=0;R<p;R++){let N=d[R],F=m[R],L=v[R],k=M*A*4*R;for(let H=0;H<N.count;H++){let J=H*T;u===!0&&(s.fromBufferAttribute(N,H),S[k+J+0]=s.x,S[k+J+1]=s.y,S[k+J+2]=s.z,S[k+J+3]=0),g===!0&&(s.fromBufferAttribute(F,H),S[k+J+4]=s.x,S[k+J+5]=s.y,S[k+J+6]=s.z,S[k+J+7]=0),y===!0&&(s.fromBufferAttribute(L,H),S[k+J+8]=s.x,S[k+J+9]=s.y,S[k+J+10]=s.z,S[k+J+11]=L.itemSize===4?s.w:1)}}f={count:p,texture:x,size:new Xe(M,A)},i.set(a,f),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let u=0;for(let y=0;y<l.length;y++)u+=l[y];let g=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Dx(n,e,t,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,p=l.geometry,f=e.get(l,p);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Nx={[vh]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[bh]:"ACES_FILMIC_TONE_MAPPING",[Th]:"AGX_TONE_MAPPING",[Ah]:"NEUTRAL_TONE_MAPPING",[wh]:"CUSTOM_TONE_MAPPING"};function Ux(n,e,t,i,s,r){let o=new En(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new _n;h.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new yt([0,2,0,0,2,0],2));let p=new Ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Yt(h,p),u=new ms(-1,1,1,-1,0,1),g=null,y=null,d=!1,m,v=null,_=[],M=!1,A=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),c!==null&&c.setSize(S,x);for(let T=0;T<_.length;T++){let I=_[T];I.setSize&&I.setSize(S,x)}},this.setEffects=function(S){_=S,M=_.length>0&&_[0].isRenderPass===!0;let x=o.width,T=o.height;_.length>0&&a===null&&(a=new En(x,T,{type:oi,depthBuffer:!1,stencilBuffer:!1}),c=new En(x,T,{type:oi,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&_.some(R=>R.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&l===null&&(l=new Xi(x,T),r===!0&&(l.format=Ri,l.type=Gs)),o.dispose(),o.depthTexture=I?l:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let R=0;R<_.length;R++){let N=_[R];N.setSize&&N.setSize(x,T),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(S,x){if(d||S.toneMapping===Ei&&_.length===0)return!1;if(v=x,x!==null){let T=x.width,I=x.height;(o.width!==T||o.height!==I)&&this.setSize(T,I)}return M===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=Ei,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=m,d=!0;let x=performance.now(),T=(x-A)/1e3;A=x;let I=o,R=a;for(let N=0;N<_.length;N++){let F=_[N];F.enabled!==!1&&(F.render(S,R,I,T),F.needsSwap!==!1&&(I=R,R=R===a?c:a))}if(g!==S.outputColorSpace||y!==S.toneMapping){g=S.outputColorSpace,y=S.toneMapping,p.defines={},st.getTransfer(g)===dt&&(p.defines.SRGB_TRANSFER="");let N=Nx[y];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(v),S.render(f,u),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var Cd=new en,Id=new Xi(1,1),Pd=new po(1),Ld=new ao,Dd=new Ha,Nd=new fo,ld=[],cd=[],hd=new Float32Array(16),ud=new Float32Array(9),fd=new Float32Array(4);function Rr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ld[s];if(r===void 0&&(r=new Float32Array(s),ld[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ec(n,e){let t=cd[e];t===void 0&&(t=new Int32Array(e),cd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Fx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ox(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function Bx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function kx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function zx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,i))return;fd.set(i),n.uniformMatrix2fv(this.addr,!1,fd),Wt(t,i)}}function Gx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,i))return;ud.set(i),n.uniformMatrix3fv(this.addr,!1,ud),Wt(t,i)}}function Vx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,i))return;hd.set(i),n.uniformMatrix4fv(this.addr,!1,hd),Wt(t,i)}}function Hx(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function Xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function Yx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Zx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function Jx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function $x(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function tc(n){return n.version===0&&(n.compareFunction=Oh,n.needsUpdate=!0),n}function Kx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=tc(Id):r=Cd,t.setTexture2D(e||r,s)}function jx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Dd,s)}function Qx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=tc(Pd):r=Nd,t.setTextureCube(e||r,s)}function e_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ld,s)}function t_(n){switch(n){case 5126:return Fx;case 35664:return Ox;case 35665:return Bx;case 35666:return kx;case 35674:return zx;case 35675:return Gx;case 35676:return Vx;case 5124:case 35670:return Hx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return Zx;case 36295:return Jx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return e_}}function n_(n,e){n.uniform1fv(this.addr,e)}function i_(n,e){let t=Rr(e,this.size,2);n.uniform2fv(this.addr,t)}function s_(n,e){let t=Rr(e,this.size,3);n.uniform3fv(this.addr,t)}function r_(n,e){let t=Rr(e,this.size,4);n.uniform4fv(this.addr,t)}function o_(n,e){let t=Rr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function a_(n,e){let t=Rr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function l_(n,e){let t=Rr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function c_(n,e){n.uniform1iv(this.addr,e)}function h_(n,e){n.uniform2iv(this.addr,e)}function u_(n,e){n.uniform3iv(this.addr,e)}function f_(n,e){n.uniform4iv(this.addr,e)}function d_(n,e){n.uniform1uiv(this.addr,e)}function p_(n,e){n.uniform2uiv(this.addr,e)}function m_(n,e){n.uniform3uiv(this.addr,e)}function g_(n,e){n.uniform4uiv(this.addr,e)}function x_(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=tc(Id):o=Cd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function __(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Dd,r[o])}function y_(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=tc(Pd):o=Nd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function v_(n,e,t){let i=this.cache,s=e.length,r=ec(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ld,r[o])}function M_(n){switch(n){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return o_;case 35675:return a_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return f_;case 5125:return d_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return v_}}var Zh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=t_(t.type)}},Jh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=M_(t.type)}},$h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function dd(n,e){n.seq.push(e),n.map[e.id]=e}function S_(n,e,t){let i=n.name,s=i.length;for(Xh.lastIndex=0;;){let r=Xh.exec(i),o=Xh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){dd(t,l===void 0?new Zh(a,n,e):new Jh(a,n,e));break}else{let p=t.map[a];p===void 0&&(p=new $h(a),dd(t,p)),t=p}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);S_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function pd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var b_=37297,w_=0;function T_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var md=new He;function A_(n){st._getMatrix(md,st.workingColorSpace,n);let e=`mat3( ${md.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case ro:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function gd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+T_(n.getShaderSource(e),a)}else return r}function E_(n,e){let t=A_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var R_={[vh]:"Linear",[Mh]:"Reinhard",[Sh]:"Cineon",[bh]:"ACESFilmic",[Th]:"AgX",[Ah]:"Neutral",[wh]:"Custom"};function C_(n,e){let t=R_[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jl=new U;function I_(){st.getLuminanceCoefficients(Jl);let n=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function L_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function D_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Lo(n){return n!==""}function xd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _d(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var N_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kh(n){return n.replace(N_,U_)}function U_(n,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Kh(t)}var F_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yd(n){return n.replace(F_,O_)}function O_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var B_={[Os]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function k_(n){return B_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var z_={[xs]:"ENVMAP_MODE_REFRACTION"};function G_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":z_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var V_={[yh]:"ENVMAP_BLENDING_MULTIPLY",[Bf]:"ENVMAP_BLENDING_MIX",[kf]:"ENVMAP_BLENDING_ADD"};function H_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":V_[n.combine]||"ENVMAP_BLENDING_NONE"}function W_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=k_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=G_(t),p=H_(t),f=P_(t),u=L_(r),g=s.createProgram(),y,d,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Lo).join(`
`),y.length>0&&(y+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Lo).join(`
`),d.length>0&&(d+=`
`)):(y=[vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),d=[vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?$e.tonemapping_pars_fragment:"",t.toneMapping!==Ei?C_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,E_("linearToOutputTexel",t.outputColorSpace),I_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lo).join(`
`)),o=Kh(o),o=xd(o,t),o=_d(o,t),a=Kh(a),a=xd(a,t),a=_d(a,t),o=yd(o),a=yd(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,d=["#define varying in",t.glslVersion===Bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=m+y+o,_=m+d+a,M=pd(s,s.VERTEX_SHADER,v),A=pd(s,s.FRAGMENT_SHADER,_);s.attachShader(g,M),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(A)||"",k=N.trim(),H=F.trim(),J=L.trim(),V=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,A);else{let W=gd(s,M,"vertex"),j=gd(s,A,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+W+`
`+j)}else k!==""?Ve("WebGLProgram: Program Info Log:",k):(H===""||J==="")&&(K=!1);K&&(R.diagnostics={runnable:V,programLog:k,vertexShader:{log:H,prefix:y},fragmentShader:{log:J,prefix:d}})}s.deleteShader(M),s.deleteShader(A),x=new Ar(s,g),T=D_(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,b_)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=w_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var X_=0,jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Qh(e),t.set(e,i)),i}},Qh=class{constructor(e){this.id=X_++,this.code=e,this.usedTimes=0}};function q_(n){return n===_s||n===Ro||n===Co}function Y_(n,e,t,i,s,r){let o=new lo,a=new jh,c=new Set,l=[],h=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,T,I,R,N,F){let L=R.fog,k=N.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||H,J),K=f[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&Ve("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let j=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Se=j!==void 0?j.length:0,Te=0;k.morphAttributes.position!==void 0&&(Te=1),k.morphAttributes.normal!==void 0&&(Te=2),k.morphAttributes.color!==void 0&&(Te=3);let Qe,Z,ye,Ee;if(K){let ge=Ii[K];Qe=ge.vertexShader,Z=ge.fragmentShader}else{Qe=x.vertexShader,Z=x.fragmentShader;let ge=a.getVertexShaderStage(x),Je=a.getFragmentShaderStage(x);a.update(x,ge,Je),ye=ge.id,Ee=Je.id}let Ue=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),qe=N.isInstancedMesh===!0,Ft=N.isBatchedMesh===!0,Fe=!!x.map,pt=!!x.matcap,wt=!!V,tt=wt&&V.isPMREMTexture===!0,Jt=!!x.aoMap,Lt=!!x.lightMap,Ln=!!x.bumpMap&&x.wireframe===!1,Tt=!!x.normalMap,Yn=!!x.displacementMap,$t=!!x.emissiveMap,Sn=!!x.metalnessMap,Dn=!!x.roughnessMap,Nn=x.anisotropy>0,D=x.clearcoat>0,Un=x.diffuseRoughness>0,At=x.dispersion>0,Et=x.retroreflectivity>0,ce=x.iridescence>0,Gt=x.sheen>0,Oe=x.transmission>0,We=Nn&&!!x.anisotropyMap,E=D&&!!x.clearcoatMap,b=D&&!!x.clearcoatNormalMap,O=D&&!!x.clearcoatRoughnessMap,ee=Un&&!!x.diffuseRoughnessMap,$=ce&&!!x.iridescenceMap,ae=ce&&!!x.iridescenceThicknessMap,he=Gt&&!!x.sheenColorMap,q=Gt&&!!x.sheenRoughnessMap,Y=!!x.specularMap,le=!!x.specularColorMap,Ae=!!x.specularIntensityMap,C=Oe&&!!x.transmissionMap,X=Oe&&!!x.thicknessMap,te=!!x.gradientMap,re=!!x.alphaMap,de=x.alphaTest>0,me=!!x.alphaHash,Be=!!x.extensions,ne=Ei;x.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(ne=n.toneMapping);let Ye=tt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Pe={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Qe,fragmentShader:Z,defines:x.defines,customVertexShaderID:ye,customFragmentShaderID:Ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Ft,batchingColor:Ft&&N._colorsTexture!==null,instancing:qe,instancingColor:qe&&N.instanceColor!==null,instancingMorph:qe&&N.morphTexture!==null,outputColorSpace:Ue===null?n.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Fe,matcap:pt,envMap:wt,envMapMode:wt&&V.mapping,envMapPMREM:tt,envMapMaxLod:tt?Ye.length-1:null,envMapSize:tt?Ye[0].width:null,aoMap:Jt,lightMap:Lt,bumpMap:Ln,normalMap:Tt,displacementMap:Yn,emissiveMap:$t,normalMapObjectSpace:Tt&&x.normalMapType===Vf,normalMapTangentSpace:Tt&&x.normalMapType===ql,packedNormalMap:Tt&&x.normalMapType===ql&&q_(x.normalMap.format),metalnessMap:Sn,roughnessMap:Dn,anisotropy:Nn,anisotropyMap:We,clearcoat:D,clearcoatMap:E,clearcoatNormalMap:b,clearcoatRoughnessMap:O,diffuseRoughness:Un,diffuseRoughnessMap:ee,dispersion:At,retroreflection:Et,iridescence:ce,iridescenceMap:$,iridescenceThicknessMap:ae,sheen:Gt,sheenColorMap:he,sheenRoughnessMap:q,specularMap:Y,specularColorMap:le,specularIntensityMap:Ae,transmission:Oe,transmissionMap:C,thicknessMap:X,gradientMap:te,opaque:x.transparent===!1&&x.blending===wr&&x.alphaToCoverage===!1,alphaMap:re,alphaTest:de,alphaHash:me,combine:x.combine,mapUv:Fe&&u(x.map.channel),aoMapUv:Jt&&u(x.aoMap.channel),lightMapUv:Lt&&u(x.lightMap.channel),bumpMapUv:Ln&&u(x.bumpMap.channel),normalMapUv:Tt&&u(x.normalMap.channel),displacementMapUv:Yn&&u(x.displacementMap.channel),emissiveMapUv:$t&&u(x.emissiveMap.channel),metalnessMapUv:Sn&&u(x.metalnessMap.channel),roughnessMapUv:Dn&&u(x.roughnessMap.channel),anisotropyMapUv:We&&u(x.anisotropyMap.channel),clearcoatMapUv:E&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:$&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:he&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:q&&u(x.sheenRoughnessMap.channel),specularMapUv:Y&&u(x.specularMap.channel),specularColorMapUv:le&&u(x.specularColorMap.channel),specularIntensityMapUv:Ae&&u(x.specularIntensityMap.channel),transmissionMapUv:C&&u(x.transmissionMap.channel),thicknessMapUv:X&&u(x.thicknessMap.channel),alphaMapUv:re&&u(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Tt||Nn),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(Fe||re),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&Tt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ve,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Te,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:Fe&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===dt,decodeVideoTextureEmissive:$t&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Wn,flipSided:x.side===pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Be&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&x.extensions.multiDraw===!0||Ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function y(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)T.push(I),T.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(d(T,x),m(T,x)),T.push(x.customProgramCacheKey),T.join()}function d(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function m(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let T=f[x.type],I;if(T){let R=Ii[T];I=td.clone(R.uniforms)}else I=x.uniforms;return I}function _(x,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new W_(n,T,x,s),l.push(I),h.set(T,I)),I}function M(x){if(--x.usedTimes===0){let T=l.indexOf(x);l[T]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:_,releaseProgram:M,releaseShaderCache:A,programs:l,dispose:S}}function Z_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function J_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Md(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Sd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,g,y,d,m){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:u,material:g,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:d,group:m},n[e]=v):(v.id=f.id,v.object=f,v.geometry=u,v.material=g,v.materialVariant=o(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=d,v.group=m),e++,v}function c(f,u,g,y,d,m,v){v.reversedDepth===!0&&(d=-d);let _=a(f,u,g,y,d,m);g.transmission>0?i.push(_):g.transparent===!0?s.push(_):t.push(_)}function l(f,u,g,y,d,m){let v=a(f,u,g,y,d,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,u){t.length>1&&t.sort(f||J_),i.length>1&&i.sort(u||Md),s.length>1&&s.sort(u||Md)}function p(){for(let f=e,u=n.length;f<u;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:p,sort:h}}function $_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Sd,n.set(i,[o])):s>=r.length?(o=new Sd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function K_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ze};break;case"SpotLight":t={position:new U,direction:new U,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function j_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Q_=0;function ey(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ty(n){let e=new K_,t=j_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new at,o=new at;function a(l){let h=0,p=0,f=0,u=0,g=0,y=0,d=0,m=0,v=0,_=0,M=0,A=0,S=0,x=0,T=0,I=0;l.sort(ey);for(let N=0,F=l.length;N<F;N++){let L=l[N],k=L.color,H=L.intensity,J=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===_s?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=k.r*H,p+=k.g*H,f+=k.b*H;else if(L.isSunLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,j=t.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=j,i.sunShadowMap[g]=V;let Se=W.getViewportCount();for(let Te=0;Te<Se;Te++)i.sunShadowMatrix[y+Te]=W.getMatrix(Te),i.sunShadowCascade[y+Te]=W._cascadeData[Te];y+=Se,g++}i.sun[u]=K,u++}else if(L.isDirectionalLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,j=t.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,i.directionalShadow[d]=j,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=L.shadow.matrix,A++}i.directional[d]=K,d++}else if(L.isSpotLight){let K=e.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(k).multiplyScalar(H),K.distance=J,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,i.spot[v]=K;let W=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,W.updateMatrices(L),L.castShadow&&I++),i.spotLightMatrix[v]=W.matrix,L.castShadow){let j=t.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,i.spotShadow[v]=j,i.spotShadowMap[v]=V,x++}v++}else if(L.isRectAreaLight){let K=e.get(L);K.color.copy(k).multiplyScalar(H),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),i.rectArea[_]=K,_++}else if(L.isPointLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let W=L.shadow,j=t.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=L.shadow.matrix,S++}i.point[m]=K,m++}else if(L.isHemisphereLight){let K=e.get(L);K.skyColor.copy(L.color).multiplyScalar(H),K.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[M]=K,M++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=f;let R=i.hash;(R.sunLength!==u||R.directionalLength!==d||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==_||R.hemiLength!==M||R.numSunShadows!==g||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==T)&&(i.sun.length=u,i.directional.length=d,i.spot.length=v,i.rectArea.length=_,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-I,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=I,R.sunLength=u,R.directionalLength=d,R.pointLength=m,R.spotLength=v,R.rectAreaLength=_,R.hemiLength=M,R.numSunShadows=g,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=T,i.version=Q_++)}function c(l,h){let p=0,f=0,u=0,g=0,y=0,d=0,m=h.matrixWorldInverse;for(let v=0,_=l.length;v<_;v++){let M=l[v];if(M.isSunLight){let A=i.sun[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),p++}else if(M.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),f++}else if(M.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let A=i.point[u];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let A=i.hemi[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),d++}}}return{setup:a,setupView:c,state:i}}function bd(n){let e=new ty(n),t=[],i=[],s=[];function r(p){h.camera=p,t.length=0,i.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):t.push(p)}function a(p){i.push(p)}function c(){e.setup(t),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function l(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function ny(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new bd(n),e.set(s,[a])):r>=o.length?(a=new bd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ry=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],oy=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],wd=new at,Po=new U,qh=new U;function ay(n,e,t){let i=new cs,s=new Xe,r=new Xe,o=new vt,a=new Za,c=new Ja,l={},h=t.maxTextureSize,p={[gs]:pn,[pn]:gs,[Wn]:Wn},f=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:iy,fragmentShader:sy}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new _n;g.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Yt(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Os;let m=this.type;this.render=function(S,x,T){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===yf&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Os);let I=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Bs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=m!==this.type;L&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(H=>H.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,H=S.length;k<H;k++){let J=S[k],V=J.shadow;if(V===void 0){Ve("WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let K=V.getFrameExtents();s.multiply(K),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,V.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===br){if(J.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new En(s.x,s.y,{format:_s,type:oi,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),V.map.texture.name=J.name+".shadowMap",V.map.depthTexture=new Xi(s.x,s.y,mn),V.map.depthTexture.name=J.name+".shadowMapDepth",V.map.depthTexture.format=bi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ct,V.map.depthTexture.magFilter=Ct}else J.isPointLight?(V.map=new Do(s.x),V.map.depthTexture=new po(s.x,ri)):(V.map=new En(s.x,s.y),V.map.depthTexture=new Xi(s.x,s.y,ri)),V.map.depthTexture.name=J.name+".shadowMap",V.map.depthTexture.format=bi,this.type===Os?(V.map.depthTexture.compareFunction=W?Fh:Uh,V.map.depthTexture.minFilter=Qt,V.map.depthTexture.magFilter=Qt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ct,V.map.depthTexture.magFilter=Ct);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();J.isPointLight!==!0&&V.updateMatrices(J,T);let Se=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:T.layers;for(let Te=0;Te<j;Te++){let Qe=V.getCamera(Te);if(J.isPointLight){let Z=V.camera,ye=V.matrix,Ee=J.distance||Z.far;Ee!==Z.far&&(Z.far=Ee,Z.updateProjectionMatrix()),Po.setFromMatrixPosition(J.matrixWorld),Z.position.copy(Po),qh.copy(Z.position),qh.add(ry[Te]),Z.up.copy(oy[Te]),Z.lookAt(qh),Z.updateMatrixWorld(),ye.makeTranslation(-Po.x,-Po.y,-Po.z),wd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),V._frustum.setFromProjectionMatrix(wd,Z.coordinateSystem,Z.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,Te),n.clear();else{Te===0&&(n.setRenderTarget(V.map),n.clear());let Z=V.getViewport(Te);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(o)}i=V.getFrustum(Te),M(x,T,Qe,J,Se,this.type)}V.isPointLightShadow!==!0&&this.type===br&&v(V,T),V.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(I,R,N)};function v(S,x){let T=e.update(y);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new En(s.x,s.y,{format:_s,type:oi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(x,null,T,f,y,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(x,null,T,u,y,null)}function _(S,x,T,I){let R=null,N=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=T.isPointLight===!0?c:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,L=x.uuid,k=l[F];k===void 0&&(k={},l[F]=k);let H=k[L];H===void 0&&(H=R.clone(),k[L]=H,x.addEventListener("dispose",A)),R=H}if(R.visible=x.visible,R.wireframe=x.wireframe,I===br?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:p[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=T}return R}function M(S,x,T,I,R,N){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===br)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let k=e.update(S),H=S.material;if(Array.isArray(H)){let J=k.groups;for(let V=0,K=J.length;V<K;V++){let W=J[V],j=H[W.materialIndex];if(j&&j.visible){let Se=_(S,j,I,N);S.onBeforeShadow(n,S,x,T,k,Se,W),n.renderBufferDirect(T,null,k,Se,S,W),S.onAfterShadow(n,S,x,T,k,Se,W)}}}else if(H.visible){let J=_(S,H,I,N);S.onBeforeShadow(n,S,x,T,k,J,null),n.renderBufferDirect(T,null,k,J,S,null),S.onAfterShadow(n,S,x,T,k,J,null)}}let L=S.children;for(let k=0,H=L.length;k<H;k++)M(L[k],x,T,I,R,N)}function A(S){S.target.removeEventListener("dispose",A);for(let T in l){let I=l[T],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function ly(n,e){function t(){let C=!1,X=new vt,te=null,re=new vt(0,0,0,0);return{setMask:function(de){te!==de&&!C&&(n.colorMask(de,de,de,de),te=de)},setLocked:function(de){C=de},setClear:function(de,me,Be,ne,Ye){Ye===!0&&(de*=ne,me*=ne,Be*=ne),X.set(de,me,Be,ne),re.equals(X)===!1&&(n.clearColor(de,me,Be,ne),re.copy(X))},reset:function(){C=!1,te=null,re.set(-1,0,0,0)}}}function i(){let C=!1,X=!1,te=null,re=null,de=null;return{setReversed:function(me){if(X!==me){let Be=e.get("EXT_clip_control");me?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),X=me;let ne=de;de=null,this.setClear(ne)}},getReversed:function(){return X},setTest:function(me){me?ve(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(me){te!==me&&!C&&(n.depthMask(me),te=me)},setFunc:function(me){if(X&&(me=Qf[me]),re!==me){switch(me){case Ia:n.depthFunc(n.NEVER);break;case Pa:n.depthFunc(n.ALWAYS);break;case La:n.depthFunc(n.LESS);break;case fr:n.depthFunc(n.LEQUAL);break;case Da:n.depthFunc(n.EQUAL);break;case Na:n.depthFunc(n.GEQUAL);break;case Ua:n.depthFunc(n.GREATER);break;case Fa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}re=me}},setLocked:function(me){C=me},setClear:function(me){de!==me&&(de=me,X&&(me=1-me),n.clearDepth(me))},reset:function(){C=!1,te=null,re=null,de=null,X=!1}}}function s(){let C=!1,X=null,te=null,re=null,de=null,me=null,Be=null,ne=null,Ye=null;return{setTest:function(Pe){C||(Pe?ve(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(Pe){X!==Pe&&!C&&(n.stencilMask(Pe),X=Pe)},setFunc:function(Pe,ge,Je){(te!==Pe||re!==ge||de!==Je)&&(n.stencilFunc(Pe,ge,Je),te=Pe,re=ge,de=Je)},setOp:function(Pe,ge,Je){(me!==Pe||Be!==ge||ne!==Je)&&(n.stencilOp(Pe,ge,Je),me=Pe,Be=ge,ne=Je)},setLocked:function(Pe){C=Pe},setClear:function(Pe){Ye!==Pe&&(n.clearStencil(Pe),Ye=Pe)},reset:function(){C=!1,X=null,te=null,re=null,de=null,me=null,Be=null,ne=null,Ye=null}}}let r=new t,o=new i,a=new s,c={},l=new WeakMap,h={},p={},f={},u=new WeakMap,g=[],y=null,d=!1,m=null,v=null,_=null,M=null,A=null,S=null,x=null,T=new Ze(0,0,0),I=0,R=!1,N=null,F=null,L=null,k=null,H=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,K=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=K>=2);let j=null,Se={},Te=n.getParameter(n.SCISSOR_BOX),Qe=n.getParameter(n.VIEWPORT),Z=new vt().fromArray(Te),ye=new vt().fromArray(Qe);function Ee(C,X,te,re){let de=new Uint8Array(4),me=n.createTexture();n.bindTexture(C,me),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<te;Be++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(X+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return me}let Ue={};Ue[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),Ue[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ue[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(n.DEPTH_TEST),o.setFunc(fr),Tt(!1),Yn(dh),ve(n.CULL_FACE),Lt(Bs);function ve(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function qe(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function Ft(C,X){return C===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===X&&f[n.READ_FRAMEBUFFER]===X?!1:(n.bindFramebuffer(n.FRAMEBUFFER,X),f[n.DRAW_FRAMEBUFFER]=X,f[n.READ_FRAMEBUFFER]=X,!0):f[C]===X?!1:(n.bindFramebuffer(C,X),f[C]=X,!0)}function Fe(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),f[C]||null}function pt(C,X){let te=g,re=!1;if(C){te=u.get(X),te===void 0&&(te=[],u.set(X,te));let de=C.textures;if(te.length!==de.length||te[0]!==n.COLOR_ATTACHMENT0){for(let me=0,Be=de.length;me<Be;me++)te[me]=n.COLOR_ATTACHMENT0+me;te.length=de.length,re=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,re=!0);re&&n.drawBuffers(te)}function wt(C){return y!==C?(n.useProgram(C),y=C,!0):!1}let tt={[ks]:n.FUNC_ADD,[Mf]:n.FUNC_SUBTRACT,[Sf]:n.FUNC_REVERSE_SUBTRACT};tt[bf]=n.MIN,tt[wf]=n.MAX;let Jt={[Tf]:n.ZERO,[Af]:n.ONE,[Ef]:n.SRC_COLOR,[xh]:n.SRC_ALPHA,[Df]:n.SRC_ALPHA_SATURATE,[Pf]:n.DST_COLOR,[Cf]:n.DST_ALPHA,[Rf]:n.ONE_MINUS_SRC_COLOR,[_h]:n.ONE_MINUS_SRC_ALPHA,[Lf]:n.ONE_MINUS_DST_COLOR,[If]:n.ONE_MINUS_DST_ALPHA,[Nf]:n.CONSTANT_COLOR,[Uf]:n.ONE_MINUS_CONSTANT_COLOR,[Ff]:n.CONSTANT_ALPHA,[Of]:n.ONE_MINUS_CONSTANT_ALPHA};function Lt(C,X,te,re,de,me,Be,ne,Ye,Pe){if(C===Bs){d===!0&&(qe(n.BLEND),d=!1);return}if(d===!1&&(ve(n.BLEND),d=!0),C!==vf){if(C!==m||Pe!==R){if((v!==ks||A!==ks)&&(n.blendEquation(n.FUNC_ADD),v=ks,A=ks),Pe)switch(C){case wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ph:n.blendFunc(n.ONE,n.ONE);break;case mh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ke("WebGLState: Invalid blending: ",C);break}else switch(C){case wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ph:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case mh:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",C);break}_=null,M=null,S=null,x=null,T.set(0,0,0),I=0,m=C,R=Pe}return}de=de||X,me=me||te,Be=Be||re,(X!==v||de!==A)&&(n.blendEquationSeparate(tt[X],tt[de]),v=X,A=de),(te!==_||re!==M||me!==S||Be!==x)&&(n.blendFuncSeparate(Jt[te],Jt[re],Jt[me],Jt[Be]),_=te,M=re,S=me,x=Be),(ne.equals(T)===!1||Ye!==I)&&(n.blendColor(ne.r,ne.g,ne.b,Ye),T.copy(ne),I=Ye),m=C,R=!1}function Ln(C,X){C.side===Wn?qe(n.CULL_FACE):ve(n.CULL_FACE);let te=C.side===pn;X&&(te=!te),Tt(te),C.blending===wr&&C.transparent===!1?Lt(Bs):Lt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let re=C.stencilWrite;a.setTest(re),re&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Sn(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(C){N!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),N=C)}function Yn(C){C!==xf?(ve(n.CULL_FACE),C!==F&&(C===dh?n.cullFace(n.BACK):C===_f?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),F=C}function $t(C){C!==L&&(V&&n.lineWidth(C),L=C)}function Sn(C,X,te){C?(ve(n.POLYGON_OFFSET_FILL),(k!==X||H!==te)&&(k=X,H=te,o.getReversed()&&(X=-X,te=-te),n.polygonOffset(X,te))):qe(n.POLYGON_OFFSET_FILL)}function Dn(C){C?ve(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function Nn(C){C===void 0&&(C=n.TEXTURE0+J-1),j!==C&&(n.activeTexture(C),j=C)}function D(C,X,te){te===void 0&&(j===null?te=n.TEXTURE0+J-1:te=j);let re=Se[te];re===void 0&&(re={type:void 0,texture:void 0},Se[te]=re),(re.type!==C||re.texture!==X)&&(j!==te&&(n.activeTexture(te),j=te),n.bindTexture(C,X||Ue[C]),re.type=C,re.texture=X)}function Un(){let C=Se[j];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function At(){try{n.compressedTexImage2D(...arguments)}catch(C){ke("WebGLState:",C)}}function Et(){try{n.compressedTexImage3D(...arguments)}catch(C){ke("WebGLState:",C)}}function ce(){try{n.texSubImage2D(...arguments)}catch(C){ke("WebGLState:",C)}}function Gt(){try{n.texSubImage3D(...arguments)}catch(C){ke("WebGLState:",C)}}function Oe(){try{n.compressedTexSubImage2D(...arguments)}catch(C){ke("WebGLState:",C)}}function We(){try{n.compressedTexSubImage3D(...arguments)}catch(C){ke("WebGLState:",C)}}function E(){try{n.texStorage2D(...arguments)}catch(C){ke("WebGLState:",C)}}function b(){try{n.texStorage3D(...arguments)}catch(C){ke("WebGLState:",C)}}function O(){try{n.texImage2D(...arguments)}catch(C){ke("WebGLState:",C)}}function ee(){try{n.texImage3D(...arguments)}catch(C){ke("WebGLState:",C)}}function $(C){return p[C]!==void 0?p[C]:n.getParameter(C)}function ae(C,X){p[C]!==X&&(n.pixelStorei(C,X),p[C]=X)}function he(C){Z.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function q(C){ye.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),ye.copy(C))}function Y(C,X){let te=l.get(X);te===void 0&&(te=new WeakMap,l.set(X,te));let re=te.get(C);re===void 0&&(re=n.getUniformBlockIndex(X,C.name),n.uniformBlockBinding(X,re,re),te.set(C,re))}function le(C,X,te){let de=l.get(X).get(C);c[de]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,de,te),c[de]=te)}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},j=null,Se={},f={},c={},u=new WeakMap,g=[],y=null,d=!1,m=null,v=null,_=null,M=null,A=null,S=null,x=null,T=new Ze(0,0,0),I=0,R=!1,N=null,F=null,L=null,k=null,H=null,Z.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:qe,bindFramebuffer:Ft,getBoundFramebuffer:Fe,drawBuffers:pt,useProgram:wt,setBlending:Lt,setMaterial:Ln,setFlipSided:Tt,setCullFace:Yn,setLineWidth:$t,setPolygonOffset:Sn,setScissorTest:Dn,activeTexture:Nn,bindTexture:D,unbindTexture:Un,compressedTexImage2D:At,compressedTexImage3D:Et,texImage2D:O,texImage3D:ee,pixelStorei:ae,getParameter:$,updateUBOMapping:Y,uniformBlockBinding:le,texStorage2D:E,texStorage3D:b,texSubImage2D:ce,texSubImage3D:Gt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:We,scissor:he,viewport:q,reset:Ae}}function cy(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xe,h=new WeakMap,p=new Set,f,u=new WeakMap,g=new Set,y=new FinalizationRegistry(E=>g.delete(E)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,b){return d?new OffscreenCanvas(E,b):oo("canvas")}function v(E,b,O){let ee=1,$=We(E);if(($.width>O||$.height>O)&&(ee=O/Math.max($.width,$.height)),ee<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ae=Math.floor(ee*$.width),he=Math.floor(ee*$.height);f===void 0&&(f=m(ae,he));let q=b?m(ae,he):f;return q.width=ae,q.height=he,q.getContext("2d").drawImage(E,0,0,ae,he),Ve("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ae+"x"+he+")."),q}else return"data"in E&&Ve("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),E;return E}function _(E){return E.type===mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function M(E){n.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(E,b,O,ee,$,ae=!1){if(E!==null){if(n[E]!==void 0)return n[E];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let he;ee&&(he=e.get("EXT_texture_norm16"),he||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=b;if(b===n.RED&&(O===n.FLOAT&&(q=n.R32F),O===n.HALF_FLOAT&&(q=n.R16F),O===n.UNSIGNED_BYTE&&(q=n.R8),O===n.UNSIGNED_SHORT&&he&&(q=he.R16_EXT),O===n.SHORT&&he&&(q=he.R16_SNORM_EXT)),b===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.R8UI),O===n.UNSIGNED_SHORT&&(q=n.R16UI),O===n.UNSIGNED_INT&&(q=n.R32UI),O===n.BYTE&&(q=n.R8I),O===n.SHORT&&(q=n.R16I),O===n.INT&&(q=n.R32I)),b===n.RG&&(O===n.FLOAT&&(q=n.RG32F),O===n.HALF_FLOAT&&(q=n.RG16F),O===n.UNSIGNED_BYTE&&(q=n.RG8),O===n.UNSIGNED_SHORT&&he&&(q=he.RG16_EXT),O===n.SHORT&&he&&(q=he.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RG8UI),O===n.UNSIGNED_SHORT&&(q=n.RG16UI),O===n.UNSIGNED_INT&&(q=n.RG32UI),O===n.BYTE&&(q=n.RG8I),O===n.SHORT&&(q=n.RG16I),O===n.INT&&(q=n.RG32I)),b===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGB8UI),O===n.UNSIGNED_SHORT&&(q=n.RGB16UI),O===n.UNSIGNED_INT&&(q=n.RGB32UI),O===n.BYTE&&(q=n.RGB8I),O===n.SHORT&&(q=n.RGB16I),O===n.INT&&(q=n.RGB32I)),b===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),O===n.UNSIGNED_INT&&(q=n.RGBA32UI),O===n.BYTE&&(q=n.RGBA8I),O===n.SHORT&&(q=n.RGBA16I),O===n.INT&&(q=n.RGBA32I)),b===n.RGB&&(O===n.UNSIGNED_SHORT&&he&&(q=he.RGB16_EXT),O===n.SHORT&&he&&(q=he.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),b===n.RGBA){let Y=ae?ro:st.getTransfer($);O===n.FLOAT&&(q=n.RGBA32F),O===n.HALF_FLOAT&&(q=n.RGBA16F),O===n.UNSIGNED_BYTE&&(q=Y===dt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&he&&(q=he.RGBA16_EXT),O===n.SHORT&&he&&(q=he.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(E,b){let O;return E?b===null||b===ri||b===Gs?O=n.DEPTH24_STENCIL8:b===mn?O=n.DEPTH32F_STENCIL8:b===Tr&&(O=n.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ri||b===Gs?O=n.DEPTH_COMPONENT24:b===mn?O=n.DEPTH_COMPONENT32F:b===Tr&&(O=n.DEPTH_COMPONENT16),O}function T(E,b){return _(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ct&&E.minFilter!==Qt?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function I(E){let b=new WeakRef(E);i.get(E).__ref=b,g.add(b),y.register(E,b,b)}function R(E){let b=i.get(E).__ref;b!==void 0&&(g.delete(b),y.unregister(b))}function N(E){L(E.target)}function F(E){k(E.target)}function L(E){E.removeEventListener("dispose",N),R(E),J(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&p.delete(E)}function k(E){E.removeEventListener("dispose",F),R(E),K(E)}function H(){for(let E of g){let b=E.deref();b!==void 0&&(b.isRenderTarget===!0?k(b):L(b))}g.clear(),p.clear()}function J(E){let b=i.get(E);if(b.__webglInit===void 0)return;let O=E.source,ee=u.get(O);if(ee){let $=ee[b.__cacheKey];$.usedTimes--,$.usedTimes===0&&V(E),Object.keys(ee).length===0&&u.delete(O)}i.remove(E)}function V(E){let b=i.get(E);n.deleteTexture(b.__webglTexture);let O=E.source,ee=u.get(O);delete ee[b.__cacheKey],o.memory.textures--}function K(E){let b=i.get(E);b.__depthDisposeCallback&&b.__depthDisposeCallback();let O=E.depthTexture;if(O&&O.renderTarget===E&&L(O),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let ae=0;ae<b.__webglFramebuffer[$].length;ae++)n.deleteFramebuffer(b.__webglFramebuffer[$][ae]);else n.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)n.deleteFramebuffer(b.__webglFramebuffer[$]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ee=E.textures;for(let $=0,ae=ee.length;$<ae;$++){let he=i.get(ee[$]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),o.memory.textures--),i.remove(ee[$])}i.remove(E)}let W=0;function j(){W=0}function Se(){return W}function Te(E){W=E}function Qe(){let E=W;return E>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,E}function Z(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.mipmapsAutoUpdate),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function ye(E,b){let O=i.get(E);if(E.isVideoTexture&&Gt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){let ee=E.image;if(ee===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(O,E,b);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+b)}function Ee(E,b){let O=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){Lt(O,E,b);return}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+b)}function Ue(E,b){let O=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){Lt(O,E,b);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+b)}function ve(E,b){let O=i.get(E);if(E.version>0&&O.__version!==E.version){Ln(O,E,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+b)}let qe={[Oa]:n.REPEAT,[Mi]:n.CLAMP_TO_EDGE,[Ba]:n.MIRRORED_REPEAT},Ft={[Ct]:n.NEAREST,[ll]:n.NEAREST_MIPMAP_NEAREST,[Rh]:n.NEAREST_MIPMAP_LINEAR,[Qt]:n.LINEAR,[zf]:n.LINEAR_MIPMAP_NEAREST,[zs]:n.LINEAR_MIPMAP_LINEAR},Fe={[Wf]:n.NEVER,[Oh]:n.ALWAYS,[Xf]:n.LESS,[Uh]:n.LEQUAL,[qf]:n.EQUAL,[Fh]:n.GEQUAL,[Yf]:n.GREATER,[Zf]:n.NOTEQUAL};function pt(E,b){let O=b.magFilter,ee=b.minFilter;if(b.type===mn&&b.format!==bi&&b.format!==Ri&&e.has("OES_texture_float_linear")===!1&&((O!==Ct||ee!==Ct&&ee!==ll)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Ct,ee=ee!==Ct&&ee!==Qt&&b.mipmaps.length>0?ll:Ct),n.texParameteri(E,n.TEXTURE_WRAP_S,qe[b.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,qe[b.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,qe[b.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Ft[O]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Ft[ee]),b.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Fe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ct||b.minFilter!==Rh&&b.minFilter!==zs||b.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function wt(E,b){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",N),I(b));let ee=b.source,$=u.get(ee);$===void 0&&($={},u.set(ee,$));let ae=Z(b);if(ae!==E.__cacheKey){$[ae]===void 0&&($[ae]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),$[ae].usedTimes++;let he=$[E.__cacheKey];he!==void 0&&($[E.__cacheKey].usedTimes--,he.usedTimes===0&&V(b)),E.__cacheKey=ae,E.__webglTexture=$[ae].texture}return O}function tt(E,b,O){return Math.floor(Math.floor(E/O)/b)}function Jt(E,b,O,ee){let ae=E.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,O,ee,b.data);else{ae.sort((Ae,C)=>Ae.start-C.start);let he=0;for(let Ae=1;Ae<ae.length;Ae++){let C=ae[he],X=ae[Ae],te=C.start+C.count,re=tt(X.start,b.width,4),de=tt(C.start,b.width,4);X.start<=te+1&&re===de&&tt(X.start+X.count-1,b.width,4)===re?C.count=Math.max(C.count,X.start+X.count-C.start):(++he,ae[he]=X)}ae.length=he+1;let q=t.getParameter(n.UNPACK_ROW_LENGTH),Y=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Ae=0,C=ae.length;Ae<C;Ae++){let X=ae[Ae],te=Math.floor(X.start/4),re=Math.ceil(X.count/4),de=te%b.width,me=Math.floor(te/b.width),Be=re,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,me),t.texSubImage2D(n.TEXTURE_2D,0,de,me,Be,ne,O,ee,b.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function Lt(E,b,O){let ee=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ee=n.TEXTURE_3D);let $=wt(E,b),ae=b.source;t.bindTexture(ee,E.__webglTexture,n.TEXTURE0+O);let he=i.get(ae);if(ae.version!==he.__version||$===!0){if(t.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ne=st.getPrimaries(st.workingColorSpace),Ye=b.colorSpace===Yi?null:st.getPrimaries(b.colorSpace),Pe=b.colorSpace===Yi||ne===Ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let Y=v(b.image,!1,s.maxTextureSize);Y=Oe(b,Y);let le=r.convert(b.format,b.colorSpace),Ae=r.convert(b.type),C=S(b.internalFormat,le,Ae,b.normalized,b.colorSpace,b.isVideoTexture);pt(ee,b);let X,te=b.mipmaps,re=b.isVideoTexture!==!0,de=he.__version===void 0||$===!0,me=ae.dataReady,Be=T(b,Y);if(b.isDepthTexture)C=x(b.format===Ri,b.type),de&&(re?t.texStorage2D(n.TEXTURE_2D,1,C,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,C,Y.width,Y.height,0,le,Ae,null));else if(b.isDataTexture)if(te.length>0){re&&de&&t.texStorage2D(n.TEXTURE_2D,Be,C,te[0].width,te[0].height);for(let ne=0,Ye=te.length;ne<Ye;ne++)X=te[ne],re?me&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,X.width,X.height,le,Ae,X.data):t.texImage2D(n.TEXTURE_2D,ne,C,X.width,X.height,0,le,Ae,X.data);b.generateMipmaps=!1}else re?(de&&t.texStorage2D(n.TEXTURE_2D,Be,C,Y.width,Y.height),me&&Jt(b,Y,le,Ae)):t.texImage2D(n.TEXTURE_2D,0,C,Y.width,Y.height,0,le,Ae,Y.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){re&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,C,te[0].width,te[0].height,Y.depth);for(let ne=0,Ye=te.length;ne<Ye;ne++)if(X=te[ne],b.format!==ai)if(le!==null)if(re){if(me)if(b.layerUpdates.size>0){let Pe=Wh(X.width,X.height,b.format,b.type);for(let ge of b.layerUpdates){let Je=X.data.subarray(ge*Pe/X.data.BYTES_PER_ELEMENT,(ge+1)*Pe/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,ge,X.width,X.height,1,le,Je)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,X.width,X.height,Y.depth,le,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,C,X.width,X.height,Y.depth,0,X.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,X.width,X.height,Y.depth,le,Ae,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,C,X.width,X.height,Y.depth,0,le,Ae,X.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{re&&de&&t.texStorage2D(n.TEXTURE_2D,Be,C,te[0].width,te[0].height);for(let ne=0,Ye=te.length;ne<Ye;ne++)X=te[ne],b.format!==ai?le!==null?re?me&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,X.width,X.height,le,X.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,C,X.width,X.height,0,X.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?me&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,X.width,X.height,le,Ae,X.data):t.texImage2D(n.TEXTURE_2D,ne,C,X.width,X.height,0,le,Ae,X.data)}else if(b.isDataArrayTexture)if(re){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,C,Y.width,Y.height,Y.depth),me)if(b.layerUpdates.size>0){let ne=Wh(Y.width,Y.height,b.format,b.type);for(let Ye of b.layerUpdates){let Pe=Y.data.subarray(Ye*ne/Y.data.BYTES_PER_ELEMENT,(Ye+1)*ne/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ye,Y.width,Y.height,1,le,Ae,Pe)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,le,Ae,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,C,Y.width,Y.height,Y.depth,0,le,Ae,Y.data);else if(b.isData3DTexture)re?(de&&t.texStorage3D(n.TEXTURE_3D,Be,C,Y.width,Y.height,Y.depth),me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,le,Ae,Y.data)):t.texImage3D(n.TEXTURE_3D,0,C,Y.width,Y.height,Y.depth,0,le,Ae,Y.data);else if(b.isFramebufferTexture){if(de)if(re)t.texStorage2D(n.TEXTURE_2D,Be,C,Y.width,Y.height);else{let ne=Y.width,Ye=Y.height;for(let Pe=0;Pe<Be;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,C,ne,Ye,0,le,Ae,null),ne>>=1,Ye>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ne=n.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==ne){ne.appendChild(Y),p.add(b),ne.onpaint=Je=>{let Ot=Je.changedElements;for(let Zn of p)Ot.includes(Zn.image)&&(Zn.needsUpdate=!0)},ne.requestPaint();return}let Ye;try{Ye=ne.getElementImageDefaultSize(Y)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;ne.requestPaint();return}let Pe=Math.ceil(Ye.width),ge=Math.ceil(Ye.height);if(Pe===0||ge===0)return;(de||E.__width!==Pe||E.__height!==ge)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pe,ge,0,n.RGBA,n.UNSIGNED_BYTE,null),E.__width=Pe,E.__height=ge),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Y,{width:Pe,height:ge}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(te.length>0){if(re&&de){let ne=We(te[0]);t.texStorage2D(n.TEXTURE_2D,Be,C,ne.width,ne.height)}for(let ne=0,Ye=te.length;ne<Ye;ne++)X=te[ne],re?me&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,le,Ae,X):t.texImage2D(n.TEXTURE_2D,ne,C,le,Ae,X);b.generateMipmaps=!1}else if(re){if(de){let ne=We(Y);t.texStorage2D(n.TEXTURE_2D,Be,C,ne.width,ne.height)}me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,Ae,Y)}else t.texImage2D(n.TEXTURE_2D,0,C,le,Ae,Y);_(b)&&b.mipmapsAutoUpdate===!0&&M(ee),he.__version=ae.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Ln(E,b,O){if(b.image.length!==6)return;let ee=wt(E,b),$=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+O);let ae=i.get($);if($.version!==ae.__version||ee===!0){t.activeTexture(n.TEXTURE0+O);let he=st.getPrimaries(st.workingColorSpace),q=b.colorSpace===Yi?null:st.getPrimaries(b.colorSpace),Y=b.colorSpace===Yi||he===q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let le=b.isCompressedTexture||b.image[0].isCompressedTexture,Ae=b.image[0]&&b.image[0].isDataTexture,C=[];for(let ge=0;ge<6;ge++)!le&&!Ae?C[ge]=v(b.image[ge],!0,s.maxCubemapSize):C[ge]=Ae?b.image[ge].image:b.image[ge],C[ge]=Oe(b,C[ge]);let X=C[0],te=r.convert(b.format,b.colorSpace),re=r.convert(b.type),de=S(b.internalFormat,te,re,b.normalized,b.colorSpace),me=b.isVideoTexture!==!0,Be=ae.__version===void 0||ee===!0,ne=$.dataReady,Ye=T(b,X);pt(n.TEXTURE_CUBE_MAP,b);let Pe;if(b.isDepthTexture){if(de=x(b.format===Ri,b.type),Be)if(me)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,X.width,X.height);else for(let ge=0;ge<6;ge++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,de,X.width,X.height,0,te,re,null)}else if(le){me&&Be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,de,X.width,X.height);for(let ge=0;ge<6;ge++){Pe=C[ge].mipmaps;for(let Je=0;Je<Pe.length;Je++){let Ot=Pe[Je];b.format!==ai?te!==null?me?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je,0,0,Ot.width,Ot.height,te,Ot.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je,de,Ot.width,Ot.height,0,Ot.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je,0,0,Ot.width,Ot.height,te,re,Ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je,de,Ot.width,Ot.height,0,te,re,Ot.data)}}}else{if(Pe=b.mipmaps,me&&Be){Pe.length>0&&Ye++;let ge=We(C[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,de,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Ae){me?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,C[ge].width,C[ge].height,te,re,C[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,de,C[ge].width,C[ge].height,0,te,re,C[ge].data);for(let Je=0;Je<Pe.length;Je++){let Zn=Pe[Je].image[ge].image;me?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je+1,0,0,Zn.width,Zn.height,te,re,Zn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je+1,de,Zn.width,Zn.height,0,te,re,Zn.data)}}else{me?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,te,re,C[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,de,te,re,C[ge]);for(let Je=0;Je<Pe.length;Je++){let Ot=Pe[Je];me?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je+1,0,0,te,re,Ot.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Je+1,de,te,re,Ot.image[ge])}}}_(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ae.__version=$.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Tt(E,b,O,ee,$,ae){let he=r.convert(O.format,O.colorSpace),q=r.convert(O.type),Y=S(O.internalFormat,he,q,O.normalized,O.colorSpace),le=i.get(b),Ae=i.get(O);if(Ae.__renderTarget=b,!le.__hasExternalTextures){let C=Math.max(1,b.width>>ae),X=Math.max(1,b.height>>ae);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?t.texImage3D($,ae,Y,C,X,b.depth,0,he,q,null):t.texImage2D($,ae,Y,C,X,0,he,q,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),ce(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,$,Ae.__webglTexture,0,Et(b)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,$,Ae.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Yn(E,b,O){if(n.bindRenderbuffer(n.RENDERBUFFER,E),b.depthBuffer){let ee=b.depthTexture,$=ee&&ee.isDepthTexture?ee.type:null,ae=x(b.stencilBuffer,$),he=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ce(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(b),ae,b.width,b.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(b),ae,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ae,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,E)}else{let ee=b.textures;for(let $=0;$<ee.length;$++){let ae=ee[$],he=r.convert(ae.format,ae.colorSpace),q=r.convert(ae.type),Y=S(ae.internalFormat,he,q,ae.normalized,ae.colorSpace);ce(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(b),Y,b.width,b.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(b),Y,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Y,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $t(E,b,O){let ee=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=i.get(b.depthTexture);$.__renderTarget=b;let ae=ee?b.depthTexture.image[0]:b.depthTexture.image;(!$.__webglTexture||ae.width!==b.width||ae.height!==b.height)&&(ae.width=b.width,ae.height=b.height,b.depthTexture.needsUpdate=!0),ee?ve(b.depthTexture,0):ye(b.depthTexture,0);let he=$.__webglTexture,q=Et(b),Y=ee?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,le=b.depthTexture.format===Ri?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===bi)ce(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,Y,he,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,le,Y,he,0);else if(b.depthTexture.format===Ri)ce(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,Y,he,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,le,Y,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Sn(E){let b=i.get(E),O=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let ee=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ee){let $=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ee.removeEventListener("dispose",$)};ee.addEventListener("dispose",$),b.__depthDisposeCallback=$}b.__boundDepthTexture=ee}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(O)for(let ee=0;ee<6;ee++)$t(b.__webglFramebuffer[ee],E,ee);else E.texture.mipmaps.length>0?$t(b.__webglFramebuffer[0],E,0):$t(b.__webglFramebuffer,E,0);else if(O){b.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ee]),b.__webglDepthbuffer[ee]===void 0)b.__webglDepthbuffer[ee]=n.createRenderbuffer(),Yn(b.__webglDepthbuffer[ee],E,!1);else{let $=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,ae)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Yn(b.__webglDepthbuffer,E,!1);else{let $=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Dn(E,b,O){let ee=i.get(E);b!==void 0&&Tt(ee.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Sn(E)}function Nn(E){let b=E.texture,O=i.get(E),ee=i.get(b);E.addEventListener("dispose",F),I(E);let $=E.textures,ae=E.isWebGLCubeRenderTarget===!0,he=$.length>1;if(he||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=b.version,o.memory.textures++),ae){O.__webglFramebuffer=[];for(let q=0;q<6;q++)if(b.mipmaps.length>0){O.__webglFramebuffer[q]=[];for(let Y=0;Y<b.mipmaps.length;Y++)O.__webglFramebuffer[q][Y]=n.createFramebuffer()}else O.__webglFramebuffer[q]=n.createFramebuffer()}else{if(b.mipmaps.length>0){O.__webglFramebuffer=[];for(let q=0;q<b.mipmaps.length;q++)O.__webglFramebuffer[q]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(he)for(let q=0,Y=$.length;q<Y;q++){let le=i.get($[q]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&ce(E)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let q=0;q<$.length;q++){let Y=$[q];O.__webglColorRenderbuffer[q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[q]);let le=r.convert(Y.format,Y.colorSpace),Ae=r.convert(Y.type),C=S(Y.internalFormat,le,Ae,Y.normalized,Y.colorSpace,E.isXRRenderTarget===!0),X=Et(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,C,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,O.__webglColorRenderbuffer[q])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Yn(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),pt(n.TEXTURE_CUBE_MAP,b);for(let q=0;q<6;q++)if(b.mipmaps.length>0)for(let Y=0;Y<b.mipmaps.length;Y++)Tt(O.__webglFramebuffer[q][Y],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else Tt(O.__webglFramebuffer[q],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);_(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(he){for(let q=0,Y=$.length;q<Y;q++){let le=$[q],Ae=i.get(le),C=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(C,Ae.__webglTexture),pt(C,le),Tt(O.__webglFramebuffer,E,le,n.COLOR_ATTACHMENT0+q,C,0),_(le)&&M(C)}t.unbindTexture()}else{let q=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(q=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(q,ee.__webglTexture),pt(q,b),b.mipmaps.length>0)for(let Y=0;Y<b.mipmaps.length;Y++)Tt(O.__webglFramebuffer[Y],E,b,n.COLOR_ATTACHMENT0,q,Y);else Tt(O.__webglFramebuffer,E,b,n.COLOR_ATTACHMENT0,q,0);_(b)?M(q):b.mipmaps.length>0&&n.texParameteri(q,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Sn(E)}function D(E){let b=E.textures;for(let O=0,ee=b.length;O<ee;O++){let $=b[O];if(_($)&&$.mipmapsAutoUpdate===!0){let ae=A(E),he=i.get($).__webglTexture;t.bindTexture(ae,he),M(ae),t.unbindTexture()}}}let Un=[];function At(E){if(E.samples>0){if(ce(E)===!1){let b=E.textures,O=E.width,ee=E.height,$=n.COLOR_BUFFER_BIT,ae=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(E),q=b.length>1;if(q)for(let le=0;le<b.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let le=0;le<b.length;le++){if(E.resolveDepthBuffer&&(E.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[le]);let Ae=i.get(b[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ae,0)}n.blitFramebuffer(0,0,O,ee,0,0,O,ee,$,n.NEAREST),c===!0&&(Un.length=0,Un.push(n.COLOR_ATTACHMENT0+le),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Un.push(ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Un))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),q)for(let le=0;le<b.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,he.__webglColorRenderbuffer[le]);let Ae=i.get(b[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,Ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let b=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Et(E){return Math.min(s.maxSamples,E.samples)}function ce(E){let b=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Gt(E){let b=o.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function Oe(E,b){let O=E.colorSpace,ee=E.format,$=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==so&&O!==Yi&&(st.getTransfer(O)===dt?(ee!==ai||$!==yn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",O)),b}function We(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=Qe,this.resetTextureUnits=j,this.getTextureUnits=Se,this.setTextureUnits=Te,this.setTexture2D=ye,this.setTexture2DArray=Ee,this.setTexture3D=Ue,this.setTextureCube=ve,this.rebindTextures=Dn,this.setupRenderTarget=Nn,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Sn,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=ce,this.dispose=H}function hy(n,e){function t(i,s=Yi){let r,o=st.getTransfer(s);if(i===yn)return n.UNSIGNED_BYTE;if(i===hl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ul)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ph)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Lh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ch)return n.BYTE;if(i===Ih)return n.SHORT;if(i===Tr)return n.UNSIGNED_SHORT;if(i===cl)return n.INT;if(i===ri)return n.UNSIGNED_INT;if(i===mn)return n.FLOAT;if(i===oi)return n.HALF_FLOAT;if(i===Dh)return n.ALPHA;if(i===Nh)return n.RGB;if(i===ai)return n.RGBA;if(i===bi)return n.DEPTH_COMPONENT;if(i===Ri)return n.DEPTH_STENCIL;if(i===fl)return n.RED;if(i===dl)return n.RED_INTEGER;if(i===_s)return n.RG;if(i===pl)return n.RG_INTEGER;if(i===ml)return n.RGBA_INTEGER;if(i===wo||i===To||i===Ao||i===Eo)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gl||i===xl||i===_l||i===yl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vl||i===Ml||i===Sl||i===bl||i===wl||i===Ro||i===Tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vl||i===Ml)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===bl)return r.COMPRESSED_R11_EAC;if(i===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ro)return r.COMPRESSED_RG11_EAC;if(i===Tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Al||i===El||i===Rl||i===Cl||i===Il||i===Pl||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Al)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===El)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Il)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ll)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ul)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ol)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zl||i===Gl||i===Vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===zl)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hl||i===Wl||i===Co||i===Xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Hn({vertexShader:uy,fragmentShader:fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Yt(new si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tu=class extends wi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,p=null,f=null,u=null,g=null,y=typeof XRWebGLBinding<"u",d=new eu,m={},v=t.getContextAttributes(),_=null,M=null,A=[],S=[],x=new Xe,T=null,I=null,R=new Tn;R.viewport=new vt;let N=new Tn;N.viewport=new vt;let F=[R,N],L=new al,k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ye=A[Z];return ye===void 0&&(ye=new gr,A[Z]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(Z){let ye=A[Z];return ye===void 0&&(ye=new gr,A[Z]=ye),ye.getGripSpace()},this.getHand=function(Z){let ye=A[Z];return ye===void 0&&(ye=new gr,A[Z]=ye),ye.getHandSpace()};function J(Z){let ye=S.indexOf(Z.inputSource);if(ye===-1)return;let Ee=A[ye];Ee!==void 0&&(Ee.update(Z.inputSource,Z.frame,l||o),Ee.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<A.length;Z++){let ye=S[Z];ye!==null&&(S[Z]=null,A[Z].disconnect(ye))}k=null,H=null,d.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(_),u=null,f=null,p=null,s=null,M=null,Qe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",V),s.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ue=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?Ri:bi,Ue=v.stencil?Gs:ri);let qe={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new En(f.textureWidth,f.textureHeight,{format:ai,type:yn,depthTexture:new Xi(f.textureWidth,f.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new En(u.framebufferWidth,u.framebufferHeight,{format:ai,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Qe.setContext(s),Qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function K(Z){for(let ye=0;ye<Z.removed.length;ye++){let Ee=Z.removed[ye],Ue=S.indexOf(Ee);Ue>=0&&(S[Ue]=null,A[Ue].disconnect(Ee))}for(let ye=0;ye<Z.added.length;ye++){let Ee=Z.added[ye],Ue=S.indexOf(Ee);if(Ue===-1){for(let qe=0;qe<A.length;qe++)if(qe>=S.length){S.push(Ee),Ue=qe;break}else if(S[qe]===null){S[qe]=Ee,Ue=qe;break}if(Ue===-1)break}let ve=A[Ue];ve&&ve.connect(Ee)}}function W(Z,ye){ye===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ye.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ye=Z.near,Ee=Z.far;d.texture!==null&&(d.depthNear>0&&(ye=d.depthNear),d.depthFar>0&&(Ee=d.depthFar)),L.near=N.near=R.near=ye,L.far=N.far=R.far=Ee,(k!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,H=L.far),L.layers.mask=Z.layers.mask|6,R.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let Ue=Z.parent,ve=L.cameras;W(L,Ue);for(let qe=0;qe<ve.length;qe++)W(ve[qe],Ue);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,L,Ue)};function j(Z,ye,Ee){Ee===null?Z.matrix.copy(ye.matrixWorld):(Z.matrix.copy(Ee.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ye.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ye.projectionMatrix),Z.projectionMatrixInverse.copy(ye.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=za*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(L)},this.getCameraTexture=function(Z){return m[Z]};let Se=null;function Te(Z,ye){if(h=ye.getViewerPose(l||o),g=ye,h!==null){let Ee=h.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let Ue=!1;Ee.length!==L.cameras.length&&(L.cameras.length=0,Ue=!0);for(let Fe=0;Fe<Ee.length;Fe++){let pt=Ee[Fe],wt=null;if(u!==null)wt=u.getViewport(pt);else{let Jt=p.getViewSubImage(f,pt);wt=Jt.viewport,Fe===0&&(e.setRenderTargetTextures(M,Jt.colorTexture,Jt.depthStencilTexture),e.setRenderTarget(M))}let tt=F[Fe];tt===void 0&&(tt=new Tn,tt.layers.enable(Fe),tt.viewport=new vt,F[Fe]=tt),tt.matrix.fromArray(pt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(pt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(wt.x,wt.y,wt.width,wt.height),Fe===0&&(L.matrix.copy(tt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ue===!0&&L.cameras.push(tt)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=i.getBinding();let Fe=p.getDepthInformation(Ee[0]);Fe&&Fe.isValid&&Fe.texture&&d.init(Fe,s.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),p=i.getBinding();for(let Fe=0;Fe<Ee.length;Fe++){let pt=Ee[Fe].camera;if(pt){let wt=m[pt];wt||(wt=new mo,m[pt]=wt);let tt=p.getCameraImage(pt);wt.sourceTexture=tt}}}}for(let Ee=0;Ee<A.length;Ee++){let Ue=S[Ee],ve=A[Ee];Ue!==null&&ve!==void 0&&ve.update(Ue,ye,l||o)}Se&&Se(Z,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),g=null}let Qe=new Td;Qe.setAnimationLoop(Te),this.setAnimationLoop=function(Z){Se=Z},this.dispose=function(){}}},dy=new at,Ud=new He;Ud.set(-1,0,0,0,1,0,0,0,1);function py(n,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,Gh(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,v,_,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),p(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&u(d,m,M)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),y(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?c(d,m,v,_):m.isSpriteMaterial?l(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===pn&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===pn&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let v=e.get(m),_=v.envMap,M=v.envMapRotation;_&&(d.envMap.value=_,d.envMapRotation.value.setFromMatrix4(dy.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Ud),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function c(d,m,v,_){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*v,d.scale.value=_*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function l(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function p(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function u(d,m,v){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pn&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function y(d,m){let v=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function my(n,e,t,i){let s={},r={};function o(v,_){let M=_.program;i.uniformBlockBinding(v,M,s[v.id])}function a(v,_){let M=s[v.id];M===void 0&&(g(v),M=c(v),s[v.id]=M,v.addEventListener("dispose",d));let A=_.program;i.updateUBOMapping(v,A);let S=e.render.frame;r[v.id]!==S&&(l(v),r[v.id]=S)}function c(v){let _=n.createBuffer(),M=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function l(v){let _=s[v.id],M=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,x=M.length;S<x;S++){let T=M[S];if(Array.isArray(T))for(let I=0,R=T.length;I<R;I++)h(T[I],S,I,A);else h(T,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,_,M,A){if(f(v,_,M,A)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let T=0;for(let I=0;I<x.length;I++){let R=x[I],N=y(R,!0);p(R,v.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,v.__data)}}function p(v,_,M){typeof v=="number"||typeof v=="boolean"?_[M]=v:v.isMatrix3?(_[M]=v.elements[0],_[M+1]=v.elements[1],_[M+2]=v.elements[2],_[M+3]=0,_[M+4]=v.elements[3],_[M+5]=v.elements[4],_[M+6]=v.elements[5],_[M+7]=0,_[M+8]=v.elements[6],_[M+9]=v.elements[7],_[M+10]=v.elements[8],_[M+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-M),M):v.toArray(_,M)}function f(v,_,M,A){let S=v.value,x=_+"_"+M;if(Array.isArray(S)){A[x]===void 0&&(A[x]=[]);let T=A[x],I=!1;for(let R=0;R<S.length;R++)u(S[R],T,R)===!0&&(I=!0);return I}return u(S,A,x)}function u(v,_,M){if(_[M]===void 0)return typeof v=="number"||typeof v=="boolean"?_[M]=v:ArrayBuffer.isView(v)?_[M]=v.slice():_[M]=v.clone(),!0;{let A=_[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return _[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){let _=v.uniforms,M=0,A=16;for(let x=0,T=_.length;x<T;x++){let I=Array.isArray(_[x])?_[x]:[_[x]];for(let R=0,N=I.length;R<N;R++){let F=I[R],L=Array.isArray(F.value)?F.value:[F.value],k=Array.isArray(_[x])||Array.isArray(F.value),H=M;for(let V=0,K=L.length;V<K;V++){let W=L[V],j=y(W,k),Se=M%A,Te=Se%j.boundary,Qe=Se+Te;M+=Te,Qe!==0&&A-Qe<j.storage&&(M+=A-Qe),V===0&&(H=M),M+=j.storage}let J=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new J((M-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let S=M%A;return S>0&&(M+=A-S),v.__size=M,v.__cache={},this}function y(v,_){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(v){let _=v.target;_.removeEventListener("dispose",d),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var gy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function xy(){return Ci===null&&(Ci=new ho(gy,16,16,_s,oi),Ci.name="DFG_LUT",Ci.minFilter=Qt,Ci.magFilter=Qt,Ci.wrapS=Mi,Ci.wrapT=Mi,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var Ql=class{constructor(e={}){let{canvas:t=$f(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:u=yn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let y=u,d=new Set([ml,pl,dl]),m=new Set([yn,ri,Tr,Gs,hl,ul]),v=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,x=[],T=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,F=null,L=null,k=null,H=null;this._outputColorSpace=Ut;let J=0,V=0,K=null,W=-1,j=null,Se=new vt,Te=new vt,Qe=null,Z=new Ze(0),ye=0,Ee=t.width,Ue=t.height,ve=1,qe=null,Ft=null,Fe=new vt(0,0,Ee,Ue),pt=new vt(0,0,Ee,Ue),wt=!1,tt=new cs,Jt=new Xa,Lt=!1,Ln=!1,Tt=new at,Yn=new U,$t=new vt,Sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dn=!1;function Nn(){return K===null?ve:1}let D=i;function Un(w,P){return t.getContext(w,P)}let At,Et,ce,Gt,Oe,We,E,b,O,ee,$,ae,he,q,Y,le,Ae,C,X,te,re,de,me;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",ge,!1),D===null){let P="webgl2";if(D=Un(P,w),D===null)throw Un(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(w){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),ke("WebGLRenderer: "+w.message),w}function Be(){At=new Rx(D),At.init(),re=new hy(D,At),Et=new xx(D,At,e,re),ce=new ly(D,At),Et.reversedDepthBuffer&&f&&ce.buffers.depth.setReversed(!0),L=D.createFramebuffer(),k=D.createFramebuffer(),H=D.createFramebuffer(),Gt=new Px(D),Oe=new Z_,We=new cy(D,At,ce,Oe,Et,re,Gt),E=new Ex(R),b=new Im(D),de=new mx(D,b),O=new Cx(D,b,Gt,de),ee=new Dx(D,O,b,de,Gt),C=new Lx(D,Et,We),Y=new _x(Oe),$=new Y_(R,E,At,Et,de,Y),ae=new py(R,Oe),he=new $_,q=new ny(At),Ae=new px(R,E,ce,ee,g,c),le=new ay(R,ee,Et),me=new my(D,Gt,Et,ce),X=new gx(D,At,Gt),te=new Ix(D,At,Gt),Gt.programs=$.programs,R.capabilities=Et,R.extensions=At,R.properties=Oe,R.renderLists=he,R.shadowMap=le,R.state=ce,R.info=Gt}y!==yn&&(I=new Ux(y,t.width,t.height,a,s,r));let ne=new tu(R,D);this.xr=ne,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=At.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=At.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(w){w===void 0||w===ve||(ve=w,this.setSize(Ee,Ue,!1))},this.getSize=function(w){return w.set(Ee,Ue)},this.setSize=function(w,P,G=!0){if(ne.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=w,Ue=P,t.width=Math.floor(w*ve),t.height=Math.floor(P*ve),G===!0&&(t.style.width=w+"px",t.style.height=P+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,w,P)},this.getDrawingBufferSize=function(w){return w.set(Ee*ve,Ue*ve).floor()},this.setDrawingBufferSize=function(w,P,G){Ee=w,Ue=P,ve=G,t.width=Math.floor(w*G),t.height=Math.floor(P*G),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,w,P)},this.setEffects=function(w){if(y===yn){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let P=0;P<w.length;P++)if(w[P].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Se)},this.getViewport=function(w){return w.copy(Fe)},this.setViewport=function(w,P,G,B){w.isVector4?Fe.set(w.x,w.y,w.z,w.w):Fe.set(w,P,G,B),ce.viewport(Se.copy(Fe).multiplyScalar(Nn()).round())},this.getScissor=function(w){return w.copy(pt)},this.setScissor=function(w,P,G,B){w.isVector4?pt.set(w.x,w.y,w.z,w.w):pt.set(w,P,G,B),ce.scissor(Te.copy(pt).multiplyScalar(Nn()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(w){ce.setScissorTest(wt=w)},this.setOpaqueSort=function(w){qe=w},this.setTransparentSort=function(w){Ft=w},this.getClearColor=function(w){return w.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(w=!0,P=!0,G=!0){let B=0;if(w){let z=!1;if(K!==null){let ue=K.texture.format;z=d.has(ue)}if(z){let ue=K.texture.type,Re=m.has(ue),fe=Ae.getClearColor(),Me=Ae.getClearAlpha(),De=fe.r,ze=fe.g,nt=fe.b;Re?(v[0]=De,v[1]=ze,v[2]=nt,v[3]=Me,D.clearBufferuiv(D.COLOR,0,v)):(_[0]=De,_[1]=ze,_[2]=nt,_[3]=Me,D.clearBufferiv(D.COLOR,0,_))}else B|=D.COLOR_BUFFER_BIT}P&&(B|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(B|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&D.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),I!==null&&I.dispose(),Ae.dispose(),he.dispose(),q.dispose(),We.dispose(),Oe.dispose(),E.dispose(),ee.dispose(),O.dispose(),de.dispose(),me.dispose(),$.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Su),ne.removeEventListener("sessionend",bu),bs.stop()};function Ye(w){w.preventDefault(),kh("WebGLRenderer: Context Lost."),N=!0}function Pe(){kh("WebGLRenderer: Context Restored."),N=!1;let w=Gt.autoReset,P=le.enabled,G=le.autoUpdate,B=le.needsUpdate,z=le.type;Be(),Gt.autoReset=w,le.enabled=P,le.autoUpdate=G,le.needsUpdate=B,le.type=z}function ge(w){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Je(w){let P=w.target;P.removeEventListener("dispose",Je),Ot(P)}function Ot(w){Zn(w),Oe.remove(w)}function Zn(w){let P=Oe.get(w).programs;P!==void 0&&(P.forEach(function(G){$.releaseProgram(G)}),(w.isShaderMaterial||w.isNodeMaterial)&&$.releaseShaderCache(w))}this.renderBufferDirect=function(w,P,G,B,z,ue){P===null&&(P=Sn);let Re=z.isMesh&&z.matrixWorld.determinantAffine()<0,fe=vp(w,P,G,B,z);ce.setMaterial(B,Re);let Me=G.index,De=1;if(B.wireframe===!0){if(Me=O.getWireframeAttribute(G),Me===void 0)return;De=2}let ze=G.drawRange,nt=G.attributes.position,Ie=ze.start*De,je=(ze.start+ze.count)*De;ue!==null&&(Ie=Math.max(Ie,ue.start*De),je=Math.min(je,(ue.start+ue.count)*De)),Me!==null?(Ie=Math.max(Ie,0),je=Math.min(je,Me.count)):nt!=null&&(Ie=Math.max(Ie,0),je=Math.min(je,nt.count));let Dt=je-Ie;if(Dt<0||Dt===1/0)return;de.setup(z,B,fe,G,Me);let Mt,xt=X;if(Me!==null&&(Mt=b.get(Me),xt=te,xt.setIndex(Mt)),z.isMesh)B.wireframe===!0?(ce.setLineWidth(B.wireframeLinewidth*Nn()),xt.setMode(D.LINES)):xt.setMode(D.TRIANGLES);else if(z.isLine){let tn=B.linewidth;tn===void 0&&(tn=1),ce.setLineWidth(tn*Nn()),z.isLineSegments?xt.setMode(D.LINES):z.isLineLoop?xt.setMode(D.LINE_LOOP):xt.setMode(D.LINE_STRIP)}else z.isPoints?xt.setMode(D.POINTS):z.isSprite&&xt.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(At.get("WEBGL_multi_draw"))xt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let tn=z._multiDrawStarts,Ce=z._multiDrawCounts,cn=z._multiDrawCount,ht=Me?b.get(Me).bytesPerElement:1,ws=Oe.get(B).currentProgram.getUniforms();for(let nn=0;nn<cn;nn++)ws.setValue(D,"_gl_DrawID",nn),xt.render(tn[nn]/ht,Ce[nn])}else if(z.isInstancedMesh)xt.renderInstances(Ie,Dt,z.count);else if(G.isInstancedBufferGeometry){let tn=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ce=Math.min(G.instanceCount,tn);xt.renderInstances(Ie,Dt,Ce)}else xt.render(Ie,Dt)};function Mu(w,P,G,B){F!==null&&w.isNodeMaterial&&F.setObject(B,w),Lt===!0&&Y.setState(w,G,!1),w.transparent===!0&&w.side===Wn&&w.forceSinglePass===!1?(w.side=pn,w.needsUpdate=!0,Br(w,P,B),w.side=gs,w.needsUpdate=!0,Br(w,P,B),w.side=Wn):Br(w,P,B)}this.compile=function(w,P,G=null){G===null&&(G=w),F!==null&&F.renderStart(w,P,G),S=q.get(G),S.init(P),T.push(S),G.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),w!==G&&w.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Ln=this.localClippingEnabled,Lt=Y.init(this.clippingPlanes,Ln),Lt===!0&&Y.setGlobalState(this.clippingPlanes,P),F!==null&&le.render(S.state.shadowsArray,G,P);let B=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ue=z.material;if(ue)if(Array.isArray(ue))for(let Re=0;Re<ue.length;Re++){let fe=ue[Re];Mu(fe,G,P,z),B.add(fe)}else Mu(ue,G,P,z),B.add(ue)}),S=T.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(w,P,G=null){let B=this.compile(w,P,G);return new Promise(z=>{function ue(){if(B.forEach(function(Re){let Me=Oe.get(Re).currentProgram;(Me===void 0||Me.isReady())&&B.delete(Re)}),B.size===0){z(w);return}setTimeout(ue,10)}At.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let _c=null;function _p(w){_c&&_c(w)}function Su(){bs.stop()}function bu(){bs.start()}let bs=new Td;bs.setAnimationLoop(_p),typeof self<"u"&&bs.setContext(self),this.setAnimationLoop=function(w){_c=w,ne.setAnimationLoop(w),w===null?bs.stop():bs.start()},ne.addEventListener("sessionstart",Su),ne.addEventListener("sessionend",bu),this.render=function(w,P){if(P!==void 0&&P.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(w,P);let G=ne.enabled===!0&&ne.isPresenting===!0,B=I!==null&&(K===null||G)&&I.begin(R,K);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(P),P=ne.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,P,K),S=q.get(w,T.length),S.init(P),S.state.textureUnits=We.getTextureUnits(),T.push(S),Tt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Jt.setFromArrayCamera(P):tt.setFromProjectionMatrix(Tt,zn,P.reversedDepth),Ln=this.localClippingEnabled,Lt=Y.init(this.clippingPlanes,Ln),A=he.get(w,x.length),A.init(),x.push(A),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Re=R.xr.getDepthSensingMesh();Re!==null&&yc(Re,P,-1/0,R.sortObjects)}yc(w,P,0,R.sortObjects),A.finish(),F!==null&&F.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(qe,Ft),Dn=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Dn&&Ae.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&Y.beginShadows();let z=S.state.shadowsArray;if(le.render(z,w,P),Lt===!0&&Y.endShadows(),(B&&I.hasRenderPass())===!1){let Re=A.opaque,fe=A.transmissive;if(S.setupLights(),P.isArrayCamera){let Me=P.cameras;if(fe.length>0)for(let De=0,ze=Me.length;De<ze;De++){let nt=Me[De];Tu(Re,fe,w,nt)}Dn&&Ae.render(w);for(let De=0,ze=Me.length;De<ze;De++){let nt=Me[De];wu(A,w,nt,nt.viewport)}}else fe.length>0&&Tu(Re,fe,w,P),Dn&&Ae.render(w),wu(A,w,P)}K!==null&&V===0&&(We.updateMultisampleRenderTarget(K),We.updateRenderTargetMipmap(K)),B&&I.end(R),w.isScene===!0&&w.onAfterRender(R,w,P),de.resetDefaultState(),W=-1,j=null,T.pop(),T.length>0?(S=T[T.length-1],We.setTextureUnits(S.state.textureUnits),Lt===!0&&Y.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,F!==null&&F.renderEnd()};function yc(w,P,G,B){if(w.visible===!1)return;if(w.layers.test(P.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(P);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let Re=P.isArrayCamera?Jt:tt;if(!w.frustumCulled||w.intersectsFrustum(Re)){B&&$t.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Tt);let fe=ee.update(w),Me=w.material;Me.visible&&A.push(w,fe,Me,G,$t.z,null,P)}}else if(w.isMesh||w.isLine||w.isPoints){let Re=P.isArrayCamera?Jt:tt;if(!w.frustumCulled||w.intersectsFrustum(Re)){let fe=ee.update(w),Me=w.material;if(B&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),$t.copy(w.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),$t.copy(fe.boundingSphere.center)),$t.applyMatrix4(w.matrixWorld).applyMatrix4(Tt)),Array.isArray(Me)){let De=fe.groups;for(let ze=0,nt=De.length;ze<nt;ze++){let Ie=De[ze],je=Me[Ie.materialIndex];je&&je.visible&&A.push(w,fe,je,G,$t.z,Ie,P)}}else Me.visible&&A.push(w,fe,Me,G,$t.z,null,P)}}}let ue=w.children;for(let Re=0,fe=ue.length;Re<fe;Re++)yc(ue[Re],P,G,B)}function wu(w,P,G,B){let{opaque:z,transmissive:ue,transparent:Re}=w;S.setupLightsView(G),Lt===!0&&Y.setGlobalState(R.clippingPlanes,G),B&&ce.viewport(Se.copy(B)),z.length>0&&Yo(z,P,G),ue.length>0&&Yo(ue,P,G),Re.length>0&&Yo(Re,P,G),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Tu(w,P,G,B){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[B.id]===void 0){let Ie=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[B.id]=new En(1,1,{generateMipmaps:!0,type:Ie?oi:yn,minFilter:zs,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let ue=S.state.transmissionRenderTarget[B.id],Re=B.viewport||Se;ue.setSize(Re.z*R.transmissionResolutionScale,Re.w*R.transmissionResolutionScale);let fe=R.getRenderTarget(),Me=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(ue),R.getClearColor(Z),ye=R.getClearAlpha(),ye<1&&R.setClearColor(16777215,.5),R.clear(),Dn&&Ae.render(G);let ze=R.toneMapping;R.toneMapping=Ei;let nt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),S.setupLightsView(B),Lt===!0&&Y.setGlobalState(R.clippingPlanes,B),Yo(w,G,B),We.updateMultisampleRenderTarget(ue),We.updateRenderTargetMipmap(ue),At.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let je=0,Dt=P.length;je<Dt;je++){let Mt=P[je],{object:xt,geometry:tn,material:Ce,group:cn}=Mt;if(Ce.side===Wn&&xt.layers.test(B.layers)){let ht=Ce.side;Ce.side=pn,Ce.needsUpdate=!0,Au(xt,G,B,tn,Ce,cn),Ce.side=ht,Ce.needsUpdate=!0,Ie=!0}}Ie===!0&&(We.updateMultisampleRenderTarget(ue),We.updateRenderTargetMipmap(ue))}R.setRenderTarget(fe,Me,De),R.setClearColor(Z,ye),nt!==void 0&&(B.viewport=nt),R.toneMapping=ze}function Yo(w,P,G){let B=P.isScene===!0?P.overrideMaterial:null;for(let z=0,ue=w.length;z<ue;z++){let Re=w[z],{object:fe,geometry:Me,group:De}=Re,ze=Re.material;ze.allowOverride===!0&&B!==null&&(ze=B),fe.layers.test(G.layers)&&Au(fe,P,G,Me,ze,De)}}function Au(w,P,G,B,z,ue){F!==null&&z.isNodeMaterial&&F.setObject(w,z),w.onBeforeRender(R,P,G,B,z,ue),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(R,P,G,B,w,ue),z.transparent===!0&&z.side===Wn&&z.forceSinglePass===!1?(z.side=pn,z.needsUpdate=!0,R.renderBufferDirect(G,P,B,z,w,ue),z.side=gs,z.needsUpdate=!0,R.renderBufferDirect(G,P,B,z,w,ue),z.side=Wn):R.renderBufferDirect(G,P,B,z,w,ue),w.onAfterRender(R,P,G,B,z,ue)}function Eu(w){let P=0;for(let G of w)G.texture!==null&&P++;return P}function Br(w,P,G){P.isScene!==!0&&(P=Sn);let B=Oe.get(w),z=S.state.lights,ue=S.state.shadowsArray,Re=z.state.version,fe=$.getParameters(w,z.state,ue,P,G,S.state.lightProbeGridArray),Me=$.getProgramCacheKey(fe),De=B.programs;B.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?P.environment:null,B.fog=P.fog;let ze=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;B.envMap=E.get(w.envMap||B.environment,ze),B.envMapRotation=B.environment!==null&&w.envMap===null?P.environmentRotation:w.envMapRotation,De===void 0&&(w.addEventListener("dispose",Je),De=new Map,B.programs=De,B.programVariants=new Map);let nt=De.get(Me);if(nt!==void 0){if(B.currentProgram===nt&&B.lightsStateVersion===Re)return Cu(w,fe),nt}else fe.uniforms=$.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,G,fe),w.onBeforeCompile(fe,R),nt=$.acquireProgram(fe,Me),De.set(Me,nt),B.uniforms=fe.uniforms;let Ie=B.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=Y.uniform),Cu(w,fe),B.needsLights=Sp(w),B.lightsStateVersion=Re,B.needsLights&&(Ie.ambientLightColor.value=z.state.ambient,Ie.sunLights.value=z.state.sun,Ie.sunLightShadows.value=z.state.sunShadow,Ie.directionalLights.value=z.state.directional,Ie.directionalLightShadows.value=z.state.directionalShadow,Ie.spotLights.value=z.state.spot,Ie.spotLightShadows.value=z.state.spotShadow,Ie.rectAreaLights.value=z.state.rectArea,Ie.ltc_1.value=z.state.rectAreaLTC1,Ie.ltc_2.value=z.state.rectAreaLTC2,Ie.pointLights.value=z.state.point,Ie.pointLightShadows.value=z.state.pointShadow,Ie.hemisphereLights.value=z.state.hemi,Ie.sunShadowMatrix.value=z.state.sunShadowMatrix,Ie.sunShadowCascade.value=z.state.sunShadowCascade,Ie.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ie.spotLightMatrix.value=z.state.spotLightMatrix,Ie.spotLightMap.value=z.state.spotLightMap,Ie.pointShadowMatrix.value=z.state.pointShadowMatrix),B.numLightProbeGrids=Eu(S.state.lightProbeGridArray),B.currentProgram=nt,B.uniformsList=null,nt}function yp(w,P,G,B,z){let ue=Oe.get(w),Re=ue.currentProgram.id+","+B+","+z,fe=ue.programVariants.get(Re);return fe===void 0?(fe=Br(w,P,G),ue.programVariants.set(Re,fe)):(ue.currentProgram=fe,ue.uniformsList=null,ue.outputColorSpace=B,ue.toneMapping=z),fe}function Ru(w){if(w.uniformsList===null){let P=w.currentProgram.getUniforms();w.uniformsList=Ar.seqWithValue(P.seq,w.uniforms)}return w.uniformsList}function Cu(w,P){let G=Oe.get(w);G.outputColorSpace=P.outputColorSpace,G.batching=P.batching,G.batchingColor=P.batchingColor,G.instancing=P.instancing,G.instancingColor=P.instancingColor,G.instancingMorph=P.instancingMorph,G.skinning=P.skinning,G.morphTargets=P.morphTargets,G.morphNormals=P.morphNormals,G.morphColors=P.morphColors,G.morphTargetsCount=P.morphTargetsCount,G.numClippingPlanes=P.numClippingPlanes,G.numIntersection=P.numClipIntersection,G.vertexAlphas=P.vertexAlphas,G.vertexTangents=P.vertexTangents,G.toneMapping=P.toneMapping}function vp(w,P,G,B,z){P.isScene!==!0&&(P=Sn),We.resetTextureUnits();let ue=P.fog,Re=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?P.environment:null,fe=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:st.workingColorSpace,Me=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,De=E.get(B.envMap||Re,Me),ze=B.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,nt=!!G.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ie=!!G.morphAttributes.position,je=!!G.morphAttributes.normal,Dt=!!G.morphAttributes.color,Mt=Ei;B.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Mt=R.toneMapping);let xt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,tn=xt!==void 0?xt.length:0,Ce=Oe.get(B),cn=S.state.lights;if(Lt===!0&&(Ln===!0||w!==j)){let St=w===j&&B.id===W;Y.setState(B,w,St)}let ht=!1,ws=!1;B.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==cn.state.version||z.isBatchedMesh&&Ce.batching===!1||!z.isBatchedMesh&&Ce.batching===!0||z.isBatchedMesh&&Ce.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ce.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ce.instancing===!1||!z.isInstancedMesh&&Ce.instancing===!0||z.isSkinnedMesh&&Ce.skinning===!1||!z.isSkinnedMesh&&Ce.skinning===!0||z.isInstancedMesh&&Ce.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ce.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ce.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ce.instancingMorph===!1&&z.morphTexture!==null||Ce.envMap!==De||B.fog===!0&&Ce.fog!==ue||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==Y.numPlanes||Ce.numIntersection!==Y.numIntersection)||Ce.vertexAlphas!==ze||Ce.vertexTangents!==nt||Ce.morphTargets!==Ie||Ce.morphNormals!==je||Ce.morphColors!==Dt||Ce.morphTargetsCount!==tn||Ce.numLightProbeGrids!==Eu(S.state.lightProbeGridArray)?ht=!0:(Ce.outputColorSpace!==fe||Ce.toneMapping!==Mt)&&(ws=!0):(ht=!0,Ce.__version=B.version);let nn=Ce.currentProgram;(ht===!0||ws===!0)&&(nn=ws===!0?yp(B,P,z,fe,Mt):Br(B,P,z),F&&B.isNodeMaterial&&F.onUpdateProgram(B,nn,Ce));let Zo=!1,Qi=!1,Ts=!1,ot=nn.getUniforms(),Xt=Ce.uniforms;if(ce.useProgram(nn.program)&&(Zo=!0,Qi=!0,Ts=!0),B.id!==W&&(W=B.id,Qi=!0),Zo||j!==w){ce.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ot.setValue(D,"projectionMatrix",w.projectionMatrix),ot.setValue(D,"viewMatrix",w.matrixWorldInverse);let Vt=ot.map.cameraPosition;Vt!==void 0&&Vt.setValue(D,Yn.setFromMatrixPosition(w.matrixWorld)),Et.logarithmicDepthBuffer&&ot.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ot.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),j!==w&&(j=w,Qi=!0,Ts=!0)}if(Ce.needsLights&&(cn.state.sunShadowMap.length>0&&ot.setValue(D,"sunShadowMap",cn.state.sunShadowMap,We),cn.state.directionalShadowMap.length>0&&ot.setValue(D,"directionalShadowMap",cn.state.directionalShadowMap,We),cn.state.spotShadowMap.length>0&&ot.setValue(D,"spotShadowMap",cn.state.spotShadowMap,We),cn.state.pointShadowMap.length>0&&ot.setValue(D,"pointShadowMap",cn.state.pointShadowMap,We)),z.isSkinnedMesh){ot.setOptional(D,z,"bindMatrix"),ot.setOptional(D,z,"bindMatrixInverse");let St=z.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ot.setValue(D,"boneTexture",St.boneTexture,We))}z.isBatchedMesh&&(ot.setOptional(D,z,"batchingTexture"),ot.setValue(D,"batchingTexture",z._matricesTexture,We),ot.setOptional(D,z,"batchingIdTexture"),ot.setValue(D,"batchingIdTexture",z._indirectTexture,We),ot.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&ot.setValue(D,"batchingColorTexture",z._colorsTexture,We));let Jn=G.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&C.update(z,G,nn),(Qi||Ce.receiveShadow!==z.receiveShadow)&&(Ce.receiveShadow=z.receiveShadow,ot.setValue(D,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&P.environment!==null&&(Xt.envMapIntensity.value=P.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=xy()),Qi){if(ot.setValue(D,"toneMappingExposure",R.toneMappingExposure),Ce.needsLights&&Mp(Xt,Ts),ue&&B.fog===!0&&ae.refreshFogUniforms(Xt,ue),ae.refreshMaterialUniforms(Xt,B,ve,Ue,S.state.transmissionRenderTarget[w.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let St=M,Vt=0;for(let mi of S.state.lightProbeGridArray)mi.texture!==null&&(St.textures[Vt]=mi.texture,St.min[Vt]=mi.boundingBox.min,St.max[Vt]=mi.boundingBox.max,St.resolution[Vt]=mi.resolution,St.intensity[Vt]=mi.intensity,Vt++);for(let mi in St)St[mi].length=Vt;Xt.probesSH.value=St.textures,Xt.probesMin.value=St.min,Xt.probesMax.value=St.max,Xt.probesResolution.value=St.resolution,Xt.probesIntensity.value=St.intensity}Ar.upload(D,Ru(Ce),Xt,We)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ar.upload(D,Ru(Ce),Xt,We),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ot.setValue(D,"center",z.center),ot.setValue(D,"modelViewMatrix",z.modelViewMatrix),ot.setValue(D,"normalMatrix",z.normalMatrix),ot.setValue(D,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){let St=B.uniformsGroups;for(let Vt=0,mi=St.length;Vt<mi;Vt++){let Pu=St[Vt];me.update(Pu,nn),me.bind(Pu,nn)}}return nn}function Mp(w,P){w.ambientLightColor.needsUpdate=P,w.sunLights.needsUpdate=P,w.sunLightShadows.needsUpdate=P,w.directionalLights.needsUpdate=P,w.directionalLightShadows.needsUpdate=P,w.pointLights.needsUpdate=P,w.pointLightShadows.needsUpdate=P,w.spotLights.needsUpdate=P,w.spotLightShadows.needsUpdate=P,w.rectAreaLights.needsUpdate=P,w.hemisphereLights.needsUpdate=P}function Sp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(w,P,G){let B=Oe.get(w);B.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Oe.get(w.texture).__webglTexture=P,Oe.get(w.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:G,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,P){let G=Oe.get(w);G.__webglFramebuffer=P,G.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(w,P=0,G=0){K=w,J=P,V=G;let B=null,z=!1,ue=!1;if(w){let fe=Oe.get(w);if(fe.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(D.FRAMEBUFFER,fe.__webglFramebuffer),Se.copy(w.viewport),Te.copy(w.scissor),Qe=w.scissorTest,ce.viewport(Se),ce.scissor(Te),ce.setScissorTest(Qe),W=-1;return}else if(fe.__webglFramebuffer===void 0)We.setupRenderTarget(w);else if(fe.__hasExternalTextures)We.rebindTextures(w,Oe.get(w.texture).__webglTexture,Oe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ze=w.depthTexture;if(fe.__boundDepthTexture!==ze){if(ze!==null&&Oe.has(ze)&&(w.width!==ze.image.width||w.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(w)}}let Me=w.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ue=!0);let De=Oe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(De[P])?B=De[P][G]:B=De[P],z=!0):w.samples>0&&We.useMultisampledRTT(w)===!1?B=Oe.get(w).__webglMultisampledFramebuffer:Array.isArray(De)?B=De[G]:B=De,Se.copy(w.viewport),Te.copy(w.scissor),Qe=w.scissorTest}else Se.copy(Fe).multiplyScalar(ve).round(),Te.copy(pt).multiplyScalar(ve).round(),Qe=wt;if(G!==0&&(B=L),ce.bindFramebuffer(D.FRAMEBUFFER,B)&&ce.drawBuffers(w,B),ce.viewport(Se),ce.scissor(Te),ce.setScissorTest(Qe),z){let fe=Oe.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,fe.__webglTexture,G)}else if(ue){let fe=P;for(let Me=0;Me<w.textures.length;Me++){let De=Oe.get(w.textures[Me]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Me,De.__webglTexture,G,fe)}}else if(w!==null&&G!==0){let fe=Oe.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,fe.__webglTexture,G)}W=-1};function Iu(w){let P=Oe.get(w);return(P.__readFormat!==w.format||P.__readType!==w.type)&&(P.__readFormat=w.format,P.__readType=w.type,P.__formatReadable=Et.textureFormatReadable(w.format),P.__typeReadable=Et.textureTypeReadable(w.type)),P}this.readRenderTargetPixels=function(w,P,G,B,z,ue,Re,fe=0){if(!(w&&w.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Oe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Re!==void 0&&(Me=Me[Re]),Array.isArray(Me)&&(Me=Me[0]),Me){let De=ce.getBoundFramebuffer(D.READ_FRAMEBUFFER);ce.bindFramebuffer(D.READ_FRAMEBUFFER,Me);try{let ze=w.textures[fe],nt=ze.format,Ie=ze.type;w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+fe);let je=Iu(ze);if(je.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=w.width-B&&G>=0&&G<=w.height-z&&D.readPixels(P,G,B,z,re.convert(nt),re.convert(Ie),ue)}finally{ce.bindFramebuffer(D.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(w,P,G,B,z,ue,Re,fe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Oe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Re!==void 0&&(Me=Me[Re]),Array.isArray(Me)&&(Me=Me[0]),Me)if(P>=0&&P<=w.width-B&&G>=0&&G<=w.height-z){let De=ce.getBoundFramebuffer(D.READ_FRAMEBUFFER);ce.bindFramebuffer(D.READ_FRAMEBUFFER,Me);let ze=w.textures[fe],nt=ze.format,Ie=ze.type;w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+fe);let je=Iu(ze);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.bufferData(D.PIXEL_PACK_BUFFER,ue.byteLength,D.STREAM_READ),D.readPixels(P,G,B,z,re.convert(nt),re.convert(Ie),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(D.READ_FRAMEBUFFER,De);let Mt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await jf(D,Mt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ue),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Dt),D.deleteSync(Mt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,P=null,G=0){let B=Math.pow(2,-G),z=Math.floor(w.image.width*B),ue=Math.floor(w.image.height*B),Re=P!==null?P.x:0,fe=P!==null?P.y:0;We.setTexture2D(w,0),ce.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,Re,fe,z,ue),ce.unbindTexture()},this.copyTextureToTexture=function(w,P,G=null,B=null,z=0,ue=0){let Re,fe,Me,De,ze,nt,Ie,je,Dt,Mt=w.isCompressedTexture?w.mipmaps[ue]:w.image;if(G!==null)Re=G.max.x-G.min.x,fe=G.max.y-G.min.y,Me=G.isBox3?G.max.z-G.min.z:1,De=G.min.x,ze=G.min.y,nt=G.isBox3?G.min.z:0;else{let ot=Math.pow(2,-z);Re=Math.floor(w.width*ot),fe=Math.floor(w.height*ot),w.isDataArrayTexture?Me=Mt.depth:w.isData3DTexture?Me=Math.floor(Mt.depth*ot):Me=1,De=0,ze=0,nt=0}B!==null?(Ie=B.x,je=B.y,Dt=B.z):(Ie=0,je=0,Dt=0);let xt=re.convert(P.format),tn=re.convert(P.type),Ce;P.isData3DTexture?(We.setTexture3D(P,0),Ce=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(We.setTexture2DArray(P,0),Ce=D.TEXTURE_2D_ARRAY):(We.setTexture2D(P,0),Ce=D.TEXTURE_2D),ce.activeTexture(D.TEXTURE0),ce.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),ce.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ce.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let cn=ce.getParameter(D.UNPACK_ROW_LENGTH),ht=ce.getParameter(D.UNPACK_IMAGE_HEIGHT),ws=ce.getParameter(D.UNPACK_SKIP_PIXELS),nn=ce.getParameter(D.UNPACK_SKIP_ROWS),Zo=ce.getParameter(D.UNPACK_SKIP_IMAGES);ce.pixelStorei(D.UNPACK_ROW_LENGTH,Mt.width),ce.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Mt.height),ce.pixelStorei(D.UNPACK_SKIP_PIXELS,De),ce.pixelStorei(D.UNPACK_SKIP_ROWS,ze),ce.pixelStorei(D.UNPACK_SKIP_IMAGES,nt);let Qi=w.isDataArrayTexture||w.isData3DTexture,Ts=P.isDataArrayTexture||P.isData3DTexture;if(w.isDepthTexture){let ot=Oe.get(w),Xt=Oe.get(P),Jn=Oe.get(ot.__renderTarget),St=Oe.get(Xt.__renderTarget);ce.bindFramebuffer(D.READ_FRAMEBUFFER,Jn.__webglFramebuffer),ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Vt=0;Vt<Me;Vt++)Qi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Oe.get(w).__webglTexture,z,nt+Vt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Oe.get(P).__webglTexture,ue,Dt+Vt)),D.blitFramebuffer(De,ze,De+Re,ze+fe,Ie,je,Ie+Re,je+fe,D.DEPTH_BUFFER_BIT,D.NEAREST);ce.bindFramebuffer(D.READ_FRAMEBUFFER,null),ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||Oe.has(w)){let ot=Oe.get(w),Xt=Oe.get(P);ce.bindFramebuffer(D.READ_FRAMEBUFFER,k),ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,H);for(let Jn=0;Jn<Me;Jn++)Qi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ot.__webglTexture,z,nt+Jn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ot.__webglTexture,z),Ts?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xt.__webglTexture,ue,Dt+Jn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Xt.__webglTexture,ue),z!==0?D.blitFramebuffer(De,ze,De+Re,ze+fe,Ie,je,Ie+Re,je+fe,D.COLOR_BUFFER_BIT,D.NEAREST):Ts?D.copyTexSubImage3D(Ce,ue,Ie,je,Dt+Jn,De,ze,Re,fe):D.copyTexSubImage2D(Ce,ue,Ie,je,De,ze,Re,fe);ce.bindFramebuffer(D.READ_FRAMEBUFFER,null),ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ts?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Ce,ue,Ie,je,Dt,Re,fe,Me,xt,tn,Mt.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(Ce,ue,Ie,je,Dt,Mt.width,Mt.height,Me,xt,Mt.data):D.texSubImage3D(Ce,ue,Ie,je,Dt,Re,fe,Me,xt,tn,Mt):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ue,Ie,je,Re,fe,xt,tn,Mt.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ue,Ie,je,Mt.width,Mt.height,xt,Mt.data):D.texSubImage2D(D.TEXTURE_2D,ue,Ie,je,Re,fe,xt,tn,Mt);ce.pixelStorei(D.UNPACK_ROW_LENGTH,cn),ce.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ht),ce.pixelStorei(D.UNPACK_SKIP_PIXELS,ws),ce.pixelStorei(D.UNPACK_SKIP_ROWS,nn),ce.pixelStorei(D.UNPACK_SKIP_IMAGES,Zo),ue===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&D.generateMipmap(Ce),ce.unbindTexture()},this.initRenderTarget=function(w){Oe.get(w).__webglFramebuffer===void 0&&We.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?We.setTextureCube(w,0):w.isData3DTexture?We.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?We.setTexture2DArray(w,0):We.setTexture2D(w,0),ce.unbindTexture()},this.resetState=function(){J=0,V=0,K=null,ce.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function Od(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new _n;c.morphTargetsRelative=a;let l=0;for(let h=0;h<n.length;++h){let p=n[h],f=0,u=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in p.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(p.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in p.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(p.morphAttributes[g]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=p.index.count;else if(p.attributes.position!==void 0)g=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,h),l+=g}}if(t){let h=0,p=[];for(let f=0;f<n.length;++f){let u=n[f].index;for(let g=0;g<u.count;++g)p.push(u.getX(g)+h);h+=n[f].attributes.position.count}c.setIndex(p)}for(let h in r){let p=Fd(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,p)}for(let h in o){let p=o[h][0].length;if(p!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<p;++f){let u=[];for(let y=0;y<o[h].length;++y)u.push(o[h][y][f]);let g=Fd(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function Fd(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=h.isInterleavedBufferAttribute?mn:h.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new An(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let p=c/t;for(let f=0,u=h.count;f<u;f++)for(let g=0;g<t;g++){let y=h.getComponent(f,g);a.setComponent(f+p,g,y)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var _y=new Float64Array(1),ES=new Int32Array(_y.buffer);var No=new U;function Xn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;No.copy(e),No[i]=0,No.normalize();let l=.5*o/(o+a),h=1-No.angleTo(n)/c;return Math.sign(No[t])===1?h*l:a/(o+a)+l+l*(1-h)}var nc=class n extends Ai{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new U,l=new U,h=new U(e,t,i).divideScalar(2).subScalar(r),p=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=p.length/6,y=new U,d=.5/o;for(let m=0,v=0;m<p.length;m+=3,v+=2)switch(c.fromArray(p,m),l.copy(c),l.x-=Math.sign(l.x)*d,l.y-=Math.sign(l.y)*d,l.z-=Math.sign(l.z)*d,l.normalize(),p[m+0]=h.x*Math.sign(c.x)+l.x*r,p[m+1]=h.y*Math.sign(c.y)+l.y*r,p[m+2]=h.z*Math.sign(c.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/g)){case 0:y.set(1,0,0),u[v+0]=Xn(y,l,"z","y",r,i),u[v+1]=1-Xn(y,l,"y","z",r,t);break;case 1:y.set(-1,0,0),u[v+0]=1-Xn(y,l,"z","y",r,i),u[v+1]=1-Xn(y,l,"y","z",r,t);break;case 2:y.set(0,1,0),u[v+0]=1-Xn(y,l,"x","z",r,e),u[v+1]=Xn(y,l,"z","x",r,i);break;case 3:y.set(0,-1,0),u[v+0]=1-Xn(y,l,"x","z",r,e),u[v+1]=1-Xn(y,l,"z","x",r,i);break;case 4:y.set(0,0,1),u[v+0]=1-Xn(y,l,"x","y",r,e),u[v+1]=1-Xn(y,l,"y","x",r,t);break;case 5:y.set(0,0,-1),u[v+0]=Xn(y,l,"x","y",r,e),u[v+1]=1-Xn(y,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Bd=n=>new Ze(n),mt=2238250,ut=4475211,lt=8818320,li=1128008,Pi=13292502,Uo=15196102,ys=11805464,kd=16739098,Zt=4717311,Fo=16755234,su=1513756,sc=[7831918,13753313,7810095],Cr=[16758571,3537663,16726804],Gd,Vd,Hd,iu=new Map;function Wd(n,e){let t=document.createElement("canvas");t.width=t.height=1536;let i=t.getContext("2d");i.fillStyle="white",i.fillRect(0,0,1536,1536),i.drawImage(n,0,0,1536,1536),i.fillStyle="#fff",i.fillRect(0,0,16,16);let s=new ii(t);s.colorSpace=Ut,s.anisotropy=8,Gd=new us({map:s,vertexColors:!0,metalness:.19,roughness:.73});let r=new en(e);r.colorSpace=Ut,r.anisotropy=8,r.needsUpdate=!0,Hd=new us({map:r,vertexColors:!0,metalness:.095,roughness:.55}),Vd=new Ti({vertexColors:!0})}function Cn(n,e){if(iu.has(n))return iu.get(n);let t=[[],[]],i=Ne[n]?.side===2;function s(u,g,y,d,m,v,_,M,A=[0,0,0],S=-1){u.index&&(u=u.toNonIndexed()),u.scale(m,v,_).applyMatrix4(new at().makeRotationFromEuler(new ni(...A))).translate(g,y,d);let x=Bd(M),T=[],I=u.attributes.uv;i&&S!==-2&&(S=M===12887931?2:[12503114,11481622,10316082,13333031,9775909,16739098,7117872,9846061].includes(M)?1:[4072487,4268327,6304564].includes(M)?0:3,x.copy(Bd(S===1?16763042:S===0?15714980:16180948))),S>=0&&x.multiplyScalar(S===0?1.55:1.32);for(let R=0;R<I.count;R++)T.push(x.r,x.g,x.b),S>=0?I.setXY(R,.02+S%2*.5+I.getX(R)*.46,.02+(1-Math.floor(S/2))*.5+I.getY(R)*.46):I.setXY(R,.004,.996);u.setAttribute("color",new yt(T,3)),t[+(S===-2)].push(u)}let r=(u,g,y,d,m,v,_,M=-1,A)=>s(new Ai,u,g,y,d,m,v,_,A,M),o=(u,g,y,d,m,v,_,M=0)=>s(new nc(d,m,v,1,Math.min(d,m,v)*.19),u,g,y,1,1,1,_,void 0,M),a=(u,g,y,d,m,v,_=d,M=12,A=-1,S)=>s(new hs(_,d,m,M),u,g,y,1,1,1,v,S,A),c=(u,g,y,d,m,v,_,M=-1)=>s(new xo(.5,10,7),u,g,y,d,m,v,_,void 0,M),l=(u,g,y,d,m,v,_=[Math.PI/2,0,0],M=!1)=>s(new _o(d,m,6,24),u,g,y,1,1,1,v,_,M?-2:-1);function h(u,g,y,d,m=y,v=-1,_=7){let M=new U(...u),A=new U(...g),S=M.clone().lerp(A,.5),x=new hs(m,y,M.distanceTo(A),_);x.applyQuaternion(new Gn().setFromUnitVectors(new U(0,1,0),A.sub(M).normalize())),s(x,S.x,S.y,S.z,1,1,1,d,void 0,v)}let p=(u,g,y,d,m,v,_)=>r(u,g,y,d,m,v,_,-2),f=new ti;e({box:r,pad:o,ball:c,tube:a,rod:h,ring:l,led:p,put:s,group:f});for(let u=0;u<2;u++)if(t[u].length){let g=new Yt(Od(t[u]),u?Vd:i?Hd:Gd);g.castShadow=!u,g.receiveShadow=!u,f.add(g)}return iu.set(n,f),f}var Ke=[-1,1];function ci(n,e,t,i,s,r,o=1){let a=t.clone();a.name=e,a.position.set(i,s,r),a.scale.setScalar(o),n.add(a)}function zd(){return Cn("dish",({box:n,rod:e,ball:t,led:i})=>{n(0,.16,0,.22,.3,.22,ut);for(let s=-4;s<=4;s++)e([.035*s*s,.32,s*.12],[.035*s*s+.02,.81-Math.abs(s)*.04,s*.12],.073,Pi,.062);e([0,.5,0],[.7,.55,0],.036,lt),i(.69,.56,0,.1,.1,.12,ys)})}function ic(n){return Cn("gun"+n.id,({box:e,pad:t,rod:i,led:s,tube:r})=>{let o=n.key,a=n.side,c=sc[a],l=["arty","heavy","ship","fort","orb"].includes(o);r(0,0,0,.48,.19,ut,.42,12,0),t(-.07,.18,0,1.05,.36,.85,c),e(-.18,.373,0,.55,.025,.66,Pi,1);for(let h of Ke){e(.01,.221,.424*h,.55,.23,.082,lt,0),e(.14,.234,.468*h,.126,.19,.022,Cr[a]);for(let p=0;p<4;p++)i([-.42+p*.07,.34,.36*h],[-.43+p*.07,.47,.48*h],.032,ut)}if(i([-.21,.44,-.24],[.34,.47,-.24],.034,mt),e(-.09,.47,-.24,.22,.121,.115,ut,1),s(.396,.26,.27,.1,.07,.22,Cr[a]),["aa","at","jam","fort"].includes(o))for(let h of Ke){e(.06,.33,h*.43,.94,.37,.4,c,0,[0,0,.25]);for(let p of[.31,.48])for(let f of[-.1,.1])i([.48,p,h*.43+f],[.56,p+.02,h*.43+f],.078,su)}else{let h=l?2.06:o==="tank"?1.65:1.09;for(let p of o==="tower"||o==="heavy"?Ke:[0]){let f=p*.14;i([.27,.2,f],[h,.36,f],.081,ut,.049),i([.42,.22,f],[.84,.267,f],.112,lt,.081),i([h-.2,.34,f],[h,.36,f],.09,mt,.085),a===1&&s(h-.06,.424,f,.15,.03,.06,Zt)}}r(-.16,.396,.08,.18,.06,mt),i([-.44,.3,-.3],[-.52,.91,-.3],.013,mt)})}function yy(n){return Cn(n.id,({box:e,ball:t,rod:i,tube:s,led:r,ring:o,group:a})=>{let c=n.key,l=12887931,h=7086374,p=4268327,f=4072487,u=16732445,g=(_,M,A,S,x,T,I=.13)=>{i([_,M,A],[_+S*.4,M+x*.65,A+T*.4],I,9851969,I*.61),i([_+S*.4,M+x*.65,A+T*.4],[_+S,M+x,A+T],I*.63,l,0)};if(n.house){let _=n.rad,M=c==="hq"?14:c==="plant"?11:7;for(let S=0;S<17;S++){let x=S*2.4,T=_*(1.1+.12*(S%4)),I=[0,.24,0],R=[Math.cos(x)*T,.075,Math.sin(x)*T],N=[R[0]*.58,.3,R[2]*.54+.14];i(I,N,.14,p,.087),i(N,R,.097,p,.017)}if(c==="grid"||c==="tech")for(let S=0;S<3;S++){let x=Math.cos(S*2.1)*_*.52,T=Math.sin(S*2.1)*_*.52;g(x,.05,T,x*.6,_*1.81,T*.7,_*.26)}if(c==="air")for(let S of Ke)i([0,_*.92,0],[.1,_*1.26,_*.88*S],.25,h,.07);t(0,.08,0,_*2.15,.42,_*1.97,p);for(let S=0;S<M;S++){let x=S*6.283/M,T=Math.cos(x),I=Math.sin(x),R=_*(1.18+.16*Math.cos(S*3));i([0,.34,0],[T*R,.05,I*R],_*.28,h,.065),i([T*R,.05,I*R],[T*R*1.21,.03,I*R*1.16],.07,p,.01),c==="stock"||c==="camp"||c==="mine"?(t(T*_*.59,_*.3,I*_*.59,_*.65,_*(.72+.24*Math.cos(S*2)),_*.6,c==="camp"?10316082:9775909),t(T*_*.59,_*.52,I*_*.59,_*.38,_*.36,_*.36,S%2?kd:13074994)):g(T*_*.76,_*.16,I*_*.76,T*_*.34,_*(.6+.3*Math.cos(S*2)),I*_*.34,_*.19)}let A={hq:1.16,wall:.9,tower:1.92,fort:1.45,grid:1.3,tech:1.49,ultimate:1.61,plant:.89,air:1.04,stock:.4,camp:.64,mine:.54,support:1.18,dock:.64}[c]*_;s(0,A*.47,0,_*.74,A,h,_*.23,10,0);for(let S=0;S<5;S++){let x=.1*_*Math.sin(S*2);t(x,A*(.3+S*.14),0,_*(1.4-S*.14),A*.47,_*(1.42-S*.14),S%2?f:8663594,0),t(x,A*(.38+S*.14),_*(.62-S*.07),_*.27,A*.12,_*.15,u,-2)}c==="mine"||c==="dock"||c==="camp"?(o(0,A*.95,0,_*.46,.15,h),s(0,A*.96,0,_*.38,.1,2231570)):(t(0,A*1.08,0,_*.66,A*.49,_*.72,c==="support"?12503114:11481622),t(.04,A*1.19,.08,_*.48,A*.26,_*.49,u,-2));for(let S of Ke)["hq","tech","air","ultimate","plant"].includes(c)&&g(0,.18,S*_*.58,-.27*_,A*1.52,S*(c==="air"?1.1:.11)*_,_*.34),(c==="fort"||c==="tower")&&g(0,A*.66,.23*S,.22,A*.7,S*.25);return}let y=["inf","brute","rex","ghost"].includes(c),d=n.rad*1.9,m=y?d*.58:d,v=y?d*.94:d*.45;t(0,v,0,m*1.6,m*1.16,m,p);for(let _=-2;_<=2;_++){let M=_*m*.28;t(M,v+.18*m,0,m*.51,m*(1-Math.abs(_)*.15),m*(1.15-Math.abs(_)*.12),_%2?h:6304564,0),(c==="rex"||c==="worm"||c==="brute"||c==="whale")&&g(M,v+.41*m,0,-.23*m,.63*m,0,m*.12)}if(t(.65*m,v+.19*m,0,.65*m,.68*m,.62*m,h),t(.89*m,v+.22*m,0,.24*m,.19*m,.51*m,u,-2),["spit","gas","brood","bomb","regen","queen","blood"].includes(c)){t(-.47*m,v+.51*m,0,m*1.21,m*1.12,m*1.13,c==="regen"?7117872:c==="bomb"?kd:13333031);for(let _=0;_<4;_++)o(-.47*m,v+.51*m,0,.575*m,.037*m,p,[0,_*.8,0])}for(let _ of Ke){if(n.fly){let M=Cn("wing"+c,({rod:A,put:S})=>{for(let x=0;x<4;x++){let T=.64-x*.52;A([0,0,0],[T,.31,_*0+1.27-Math.abs(T)*.29],.067,p,.015),x<3&&S(new Us(.47,1.3,4),T-.22,.13,.63,.96,1,.12,9846061,[Math.PI/2,0,.1])}});ci(a,"wing"+_,M,0,v,_*.1,d),a.children.at(-1).scale.z*=_}else for(let M=0;M<(y?1:3);M++){let A=y?-.1:(M-1)*.53,S=Cn("leg"+c+M,({rod:x})=>{x([0,0,0],[A*.16,-.22,.3],.14,p,.11),x([A*.16,-.22,.3],[A*.33,y?-.9:-.44,.39],.12,h,.042)});ci(a,"leg"+_,S,A*m,v,_*m*.24,d),a.children.at(-1).scale.z*=_}y?(i([0,v+.3*m,_*.27*m],[.4*m,v-.2*m,_*.84*m],.29*m,h,.23*m),g(.4*m,v-.2*m,_*.84*m,m*.91,-.22*m,_*-.18*m,m*.24)):g(.76*m,v,.23*m*_,m*.53,.08,_*.22*m,m*.15)}})}function vy(n){return Cn(n.id,({box:e,pad:t,ball:i,tube:s,rod:r,led:o,ring:a,group:c})=>{let l=n.key,h=sc[n.side],p=Cr[n.side],f=n.side===1,u=n.rad,g=(d,m,v,_,M,A,S=h)=>{e(d,m,v,_,M,A,S,2),t(d,m+M*.5,v,_*1.03,.17,A*1.04,S),e(d,m+M*.5+.092,v,_*.81,.024,A*.79,Pi,1),o(d,m+M*.21,v+A/2+.012,_*.78,.055,.05,p)},y=(d,m,v)=>{r([d,0,m],[d,v,m],.067,lt,.023);for(let _=0;_<3;_++)e(d,v*(.72+_*.09),m,.36-_*.07,.043,.04,mt);o(d,v,m,.085,.11,.085,ys)};e(0,.025,0,u*2.15,.12,u*2.1,11776682,3);for(let d of Ke){e(0,.12,d*u*.94,u*1.82,.08,.083,mt);for(let m=-2;m<=2;m++)e(m*u*.32,.168,d*u*.94,u*.15,.02,.08,p)}if(l==="wall"){e(0,.55,0,1.56,1,.77,lt,3),e(0,.99,0,1.53,.13,.81,p);return}if(l==="tower"||l==="fort"){if(s(0,.42,0,u*.82,.73,ut,u*.6,8,2),s(0,.79,0,u*.69,.14,h,u*.69,12,0),f){s(0,1.39,0,.3,1.2,h,.16,8);for(let d=0;d<4;d++)a(0,1.05+d*.21,0,.34-.032*d,.065,lt);i(0,2,0,.48,.48,.48,Zt,-2)}else ci(c,"turret",ic(n),0,.97,0,1.22);return}if(l==="hq"){g(0,.61,.05,3.56,1.07,3.14);for(let d of Ke)g(d*1.71,.5,.36,.88,.81,2.93,f?Pi:5660246),e(d*1.72,1.02,1.53,.74,.09,.26,p),e(d*.92,.69,1.69,.4,1.13,.43,h,0);if(e(0,.48,1.74,1.38,.83,.22,mt,1),e(0,.15,2,1.34,.08,.66,lt,3),f){for(let d=0;d<3;d++)s(0,1.45+d*.49,0,1.21-d*.11,.51,li,1.17-d*.11,16),s(0,1.67+d*.49,0,1.26-d*.11,.14,h,1.26-d*.11,16,0);a(0,3.12,0,.93,.088,Zt,[Math.PI/2,0,0],!0)}else{e(-.16,1.58,-.24,2.27,.68,1.68,mt,0),e(-.16,1.78,-.22,2.34,.28,1.73,li),e(-.16,1.99,-.22,2.48,.14,1.94,h,0);for(let d=-3;d<=3;d++)e(d*.33-.16,1.79,.649,.042,.33,.046,lt);ci(c,"radar",zd(),-.52,2.12,-.32,1.22)}for(let d of Ke){for(let m of Ke)e(d*1.69,1.087,m*.52,.55,.065,.68,lt,1);r([d*.88,.13,1.8],[d*1.42,.15,2.02],.102,ut),e(d*1.51,.28,2.05,.55,.35,.33,9201732,0);for(let m=0;m<4;m++)e(d*.73,.22+m*.14,1.84,.084,.067,.043,Fo)}y(1.24,-1,3.4),y(1.52,-1.33,2.77)}else if(l==="grid")if(f){s(0,.41,0,1.01,.7,ut,.88,12,2),s(0,1.38,0,.48,1.65,li,.5,12);for(let d=0;d<6;d++)a(0,.8+d*.23,0,.51+d*.045,.073,d%2?Zt:lt,void 0,!!(d%2));s(0,2.2,0,.83,.26,h,.6,16,1)}else{g(-.26,.57,0,1.58,.98,1.88);for(let d of Ke)r([-.12,1.11,.5*d],[.8,1.16,.5*d],.113,11044176),s(.77,1.25,.5*d,.24,2.35,lt,.19,12,0),s(.77,2.16,.5*d,.21,.26,ys),s(.77,2.48,.5*d,.21,.13,mt),e(-.46,1.22,.41*d,.89,.09,.65,lt,1);for(let d=0;d<7;d++)e(-.97+d*.175,1.285,0,.035,.075,1.48,ut)}else if(l==="mine"){g(0,.37,.12,1.75,.65,1.5);for(let d of Ke){let m=l==="grid"?2.18:1.51,v=d*u*.466;s(v,m*.5,-.25,.56,m,f?lt:h,.45,16,2);for(let _=0;_<4;_++)s(v,m*(.32+_*.2),-.25,.545-_*.021,.1,_===2?p:ut);s(v,m,-.25,.46,.13,f?Zt:mt,.46,12,f?-2:1),r([v,.42,.15],[v,.42,1.03],.13,lt),r([v,.42,1.03],[v,.06,1.15],.13,ut)}if(l==="mine"){e(0,.199,1,1.3,.14,.94,ut,1);for(let d of Ke)e(.58*d,.255,1,.12,.14,1.2,p)}}else if(l==="air"||l==="support"||l==="dock"){e(0,.18,0,1.84*u,.13,u*1.72,ut,0),a(0,.266,.36,u*.56,.048,Uo),e(0,.27,.36,.7,.03,.1,Uo);for(let d of Ke)e(.34*d,.27,.36,.12,.04,.9,Uo);if(g(0,.58,-u*.62,1.68*u,.94,.8),y(-u*.63,-u*.6,2.62),l==="support"&&(e(0,1.2,-u*.62,.6,.1,.18,ys),e(0,1.2,-u*.62,.18,.11,.6,ys)),l==="dock")for(let d of Ke)e(d*1.37,.44,.16,.44,.45,2.83,p,2)}else if(l==="tech"||l==="ultimate"){s(0,.61,0,u*.86,1.05,h,u*.75,12,2);for(let d=0;d<6;d++){let m=Math.sin(d*1.047)*u*.73,v=Math.cos(d*1.047)*u*.73;e(m,.78,v,.35,1.51,.35,lt,0),o(m,1.56,v,.24,.09,.24,p)}if(l==="ultimate"){s(0,1.18,0,u*.63,.16,mt);for(let d of Ke)e(d*.73,1.31,0,.91,.13,2.14,h,0);a(0,1.49,0,1.47,.1,p);for(let d of Ke)y(d*1.32,-1.25,3.8)}else{i(0,1.22,0,2.02,1.89,2.02,f?li:Pi,0);for(let d=0;d<6;d++)a(0,1.22,0,1.02,.028,lt,[0,d*.52,0]);ci(c,"radar",zd(),0,2.18,0)}}else{if(f){let v=l==="plant"?1.65:1.28;s(0,v*.45,0,u*.92,v*.78,li,u*.69,8),s(0,v*.93,0,u*.87,.26,Pi,u*.76,8,0);for(let _=0;_<8;_++){let M=_*Math.PI*.25;r([u*.91*Math.cos(M),.11,u*.91*Math.sin(M)],[u*.79*Math.cos(M),v,u*.79*Math.sin(M)],.117,lt)}if(a(0,v*.79,0,u*.8,.049,Zt,void 0,!0),l==="camp"&&i(0,v,0,u*1.15,u*.83,u*1.15,li),l==="plant")for(let _ of Ke)e(_*.92,v+.41,0,.27,1.11,1.5,lt,0),e(_*.92,v+.93,0,.29,.081,1.23,Zt,-2);if(l==="stock")for(let _=0;_<4;_++)s(0,v+.29*_,0,.56,.18,lt,.58,8,0);return}let d=u*1.65,m=l==="plant"?1.48:l==="camp"?1.05:.75;g(0,m*.5+.15,0,d,m,1.42*u),e(0,m*.41+.15,u*.73,d*.62,m*.76,.16,mt,1),e(0,m*.81+.18,u*.74,d*.65,.1,.22,p);for(let v of Ke)e(v*d*.39,m*.52+.18,u*.71,.25,m,.31,h,0),e(v*d*.39,m+.27,0,.23,.15,u*1.44,f?Zt:p);if(l==="stock")for(let v of Ke)for(let _ of Ke){e(v*.42,1.08,_*.37,.78,.4,.62,9007948,0);for(let M of Ke)e(v*.42+.2*M,1.09,_*.37,.048,.44,.64,ut)}else if(l==="plant"){e(-1.43,1.33,.22,.33,2.54,.32,lt,2),e(-.23,2.56,.22,3.25,.27,.33,12354363,0),r([-1.37,3,.22],[.86,2.57,.22],.038,mt),r([-1.37,3,.22],[-1.37,2.34,.22],.041,mt),r([1.01,2.55,.22],[1.01,1.98,.22],.028,mt),e(1.01,1.96,.22,.23,.24,.25,p);for(let v of Ke)s(v*.38,1.46,-.92,.19,2,lt),s(v*.38,2.22,-.92,.21,.14,p),s(v*.38,2.47,-.92,.16,.05,mt)}else l==="camp"&&y(-1,-.77,2.21)}})}function My(n){return Cn(n.id,({box:e,pad:t,tube:i,ball:s,rod:r,ring:o,led:a,group:c})=>{let l=n.key,h=l==="med"?Uo:l==="fire"?10700834:l==="spot"?5203520:sc[n.side],p=["med","mechanic"].includes(l)?ys:Cr[n.side];t(0,.64,0,.3,.38,.39,h);for(let u=-1;u<=1;u++)e(.156,.625,u*.115,.088,.13,.095,3553330,0);e(0,.48,0,.334,.061,.42,mt);for(let u of Ke)s(.02,.796,.2*u,.215,.19,.164,h,0),e(0,.775,.272*u,.113,.036,.018,Cr[n.side]);r([-.2,.82,-.112],[-.24,1.196,-.112],.009,ut),e(-.18,.64,0,.17,.38,.32,ut,1),s(.04,.9,0,.266,.31,.277,mt),s(.02,.976,0,.325,.22,.324,h),a(.157,.921,0,.03,.056,.23,p);let f=l==="spot"?.92:l==="at"?.68:.48;for(let u of Ke){r([0,.8,.19*u],[.1,.55,.25*u],.094,h),r([.1,.55,.25*u],[u===1?.28:.45,.68,.08*u],.067,mt);let g=Cn("boot"+n.side,({box:y,rod:d})=>{d([0,0,0],[.05,-.19,0],.101,h,.079),d([.05,-.18,0],[-.03,-.38,0],.08,ut,.061),y(0,-.4,0,.21,.12,.132,mt)});ci(c,"leg"+u,g,0,.47,u*.109)}l==="eng"?(i(.02,1,0,.187,.089,Fo),e(.23,.48,.25,.34,.25,.16,Fo,0)):l==="med"||l==="mechanic"?(e(-.28,.65,0,.11,.34,.29,Pi),e(-.35,.65,0,.06,.21,.066,ys),e(-.35,.65,0,.06,.066,.21,ys)):l==="at"||l==="fire"?r([-.29,.86,.19],[f,.91,.19],.112,ut,.1):(e(.27,.71,.11,.53,.105,.11,mt),r([.3,.71,.11],[.33+f,.72,.11],.036,lt),e(.32,.79,.11,.19,.05,.06,li)),n.side===1&&(o(-.2,.84,0,.19,.029,Zt,[0,Math.PI/2,0],!0),a(.29,.712,.175,.32,.037,.04,l==="volt"?16105058:Zt),l==="hack"&&o(.04,1,0,.218,.016,Zt))})}function Sy(n){return Cn(n.id,({pad:e,box:t,rod:i,ring:s,led:r,tube:o,ball:a,group:c,put:l})=>{let h=n.key,p=sc[n.side],f=Cr[n.side],u=n.rad,g=u*.73;if(n.fly){if(h==="heli"){a(0,.14,0,2.24,.83,.79,p,0),a(.58,.26,0,1.22,.68,.73,li),i([-.64,.2,0],[-2.11,.46,0],.24,ut,.08),t(-2,.58,0,.21,.69,.11,p,0,[0,0,.33]),o(0,.59,0,.076,.51,lt);let y=Cn("rotor",({box:d})=>{for(let m=0;m<3;m++)d(0,0,0,3.99,.027,.109,su,-1,[0,m*Math.PI/3,0])});ci(c,"rotor",y,0,.86,0);for(let d of Ke)t(.02,0,.46*d,.58,.13,.65,p,0),i([-.39,-.06,d*.68],[.37,-.06,d*.68],.145,ut),t(.48,.13,.33*d,.18,.32,.04,f)}else if(h==="jet"||h==="cloak"){l(new Us(.62,3.3,6),0,0,0,.64,1,.88,p,[0,0,-Math.PI/2],0);for(let y of Ke)t(-.19,0,.84*y,.71,.14,1.88,p,0,[0,-y*.58,0]),t(-1.02,.23,.39*y,.68,.63,.093,p,0,[y*.52,0,.4]),i([-1.61,0,.33*y],[-.79,0,.33*y],.171,mt),r(-1.64,0,.33*y,.055,.157,.157,f);a(.59,.15,0,.88,.31,.45,li)}else{e(0,0,0,2.32*u,.66*u,u*1.12,p);for(let y of Ke)for(let d of Ke){let m=u*.72*y,v=u*.83*d;i([0,0,0],[m,0,v],.11,ut),o(m,0,v,u*.46,.21,mt,u*.44,14,1),s(m,.12,v,u*.37,.04,Zt,void 0,!0)}if(r(u*1.13,0,0,.093,.16,u*.62,Zt),h==="relay"&&(o(0,.37,0,.24,.55,li),s(0,.62,0,.33,.044,Zt,void 0,!0)),h==="carrier")for(let y of Ke)t(0,.28,y*.53,2.02,.35,.25,p,0)}return}if(n.boat||h==="barge"||h==="ferry"){let y=h==="sub";a(0,.07,0,4*u,.8*u,u*1.52,ut,0),y||e(0,.32,0,3.18*u,.28,u*1.39,p),t(-.32,.64,0,u*.84,.55,u*.77,lt,2),r(-.25,.86,0,u,.071,u*.81,f),o(-.31,1.02,0,.064,.74,mt),y||ci(c,"turret",ic(n),.61,.52,0,.75);return}if(n.side===1&&["titan","mech"].includes(h)){for(let y=0;y<(h==="titan"?3:1);y++)for(let d of Ke){let m=(y-(h==="titan"?1:0))*.66,v=Cn("joint"+y+d,({rod:_,box:M,ball:A})=>{_([0,0,0],[.21,-.28,.27*d],.16,lt),A(.21,-.28,.27*d,.33,.33,.33,mt),_([.21,-.28,.27*d],[-.08,-.84,.37*d],.15,Pi,.1),M(.01,-.91,.37*d,.47,.19,.29,mt)});ci(c,"leg"+d,v,m,.99,.32*d)}e(0,1.16,0,1.66*u,.68,1.04,p),r(.72*u,1.16,0,.28*u,.14,.85,Zt),ci(c,"turret",ic(n),0,1.55,0,u);return}for(let y of Ke){let d=y*g*.83;if(n.side)e(0,.34,d,1.92*u,.36,.31,p),r(0,.22,d,1.53*u,.06,.39,f);else{h!=="truck"&&h!=="apc"&&e(0,.27,d,2.18*u,.48,.38,mt,1);for(let m=0;m<5;m++){if((h==="truck"||h==="apc")&&m%2)continue;let v=(-.87+m*.433)*u;i([v,.25,d-.191],[v,.25,d+.191],h==="truck"?.26:.21,su),i([v,.25,d-.206],[v,.25,d+.206],.124,lt)}}t(0,.53,d,2.22*u,.11,.41,p,0),t(.54*u,.597,d,.13,.027,.4,f);for(let m=0;m<7;m++)t((m-3)*.29*u,.487,d+.195*y,.26*u,.217,.089,p,0),t((m-3)*.29*u,.393,d+.213*y,.195*u,.04,.08,ut)}e(0,.48,0,u*2.19,.55,g*1.68,p),t(-u*.68,.771,0,.62*u,.035,u*.86,ut,1);for(let y of Ke)r(u*1.09,.53,y*g*.52,.047,.097,.18,Uo);if(h==="arty")for(let y of Ke)t(-.83,.89,.45*y,.58,.45,.36,lt,2);if(h==="truck")t(-.26,.81,0,1.24,.6,1.08,13011769,2),t(.52,.82,0,.57,.61,.97,p,0),t(.68,.91,0,.32,.23,1,li);else if(h==="orb"||h==="jam"){for(let y=0;y<3;y++)s(y*.27-.35,1.19,0,.45,.069,y===1?Zt:lt,[0,Math.PI/2,0],y===1);a(0,1.17,0,.52,.52,.52,Zt,-2)}else ci(c,"turret",ic(n),.02,.79,0,h==="apc"||h==="skate"?.57:u)})}var ru=n=>n.side===2?yy(n):n.house?vy(n):n.body==="inf"?My(n):Sy(n);function Ir(n,e,t=0){return Cn("prop"+n+e+t,({put:i,tube:s,box:r,pad:o,ball:a,ring:c,rod:l,led:h})=>{let p=Zs(23+t*723);if(n==="ore")for(let f=0;f<22;f++){let u=p()*2.8-1.4,g=p()*2.4-1.2,y=p()*1.25+.2;i(new hs(.08,.33,y,5),u,y*.38,g,1,1,1,[4551800,2397088,7657931][f%3],[g*.42,p()*3,u*-.35])}else if(n==="post"){r(0,.05,0,2.5,.23,2.5,lt,3);for(let f of Ke)for(let u of Ke)l([f*.82,0,u*.82],[0,3.9,0],.09,ut);for(let f=0;f<4;f++)r(0,.47+f*.77,0,1.61-f*.28,.23,1.61-f*.28,Pi,0);s(0,3.68,0,.11,2,ut),h(0,4.7,0,.13,.16,.13,Fo)}else if(n==="ruin"){let f=2+p()*3;for(let u=0;u<f;u++){r(0,u,0,3.3,.17,3.5,lt,3);for(let g of Ke){r(g*1.39,u+.48,0,.24,.98,3,ut,2),r(0,u+.32,g*1.44,3,.6,.26,lt,3);for(let y=-1;y<=1;y++)r(y,u+.78,g*1.44,.24,.57,.21,ut)}}for(let u=0;u<16;u++)r(p()*3-1.5,p()*.5+Math.ceil(f)-.67,p()*3-1.5,p()*.86,.6,p()*.97,ut,3,[p(),p(),p()])}else if(n==="rock")for(let f=0;f<4;f++)i(new go(.95,0),p()-.5,.31,p()-.5,p()+.5,p()+.6,p()+.8,[7828326,7432289,10778964,12831696][e],[p(),p(),p()],3);else{s(0,1,0,.105,2,4010023,.054,6);for(let f=0;f<13;f++){let u=1.21-f*.079,g=1+f*.24;for(let y=0;y<6;y++){let d=y*Math.PI/3+p()*.5,m=e===3&&p()>.35?13555415:[2308910,4478258,2968118,4805429][f%4];i(new Us(u*.32,.91*u,5),Math.sin(d)*u*.51,g,Math.cos(d)*u*.51,1,1,1,m,[0,d,0],0)}}}})}function Xd(n){return Cn("kit"+n,({rod:e,box:t,ball:i,ring:s,led:r})=>{for(let o of Ke){let a=o*.51;if(n==="javelin"||n==="mortar"){t(-.19,0,a,.55,.25,.27,ut,0);for(let c of Ke){let l=n==="mortar"?.09:.065;e([-.38,.09,a+c*.071],[.07,.35,a+c*.071],l,lt),e([.07,.35,a+c*.071],[.13,.38,a+c*.071],l,n==="mortar"?mt:Fo)}}else if(n==="tesla"||n==="null"){e([-.3,0,a],[-.3,.52,a],.081,ut);for(let c=0;c<3;c++)s(-.3,.18+c*.109,a,.13,.031,n==="tesla"?Zt:8883199,void 0,!0);i(-.3,.54,a,.22,.22,.22,Pi)}else{i(-.34,.11,a,.47,.53,.55,5510695);for(let c=-1;c<=1;c++)e([-.34,.2,a+.1*c],[-.22,.7,a+.36*c],.086,14006929,.006);r(-.18,.31,a,.11,.14,.19,n==="leech"?16726357:15004754)}}})}var by=["#566044","#73736c","#b1875a","#c1cfd4"];function hi(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function rc(n){let e=fn(n),t=hi(384,288),i=t.getContext("2d");for(let s=0;s<e.tiles.length;s++){let r=e.tiles[s];i.fillStyle=[by[e.bio],"#989891","#23667a","#383e3d","#cbb07d","#4d524f"][r],i.fillRect(s%96*4,Math.floor(s/96)*4,4,4)}for(let s of e.props)s.ruin||(i.fillStyle="#19291566",i.fillRect(s.x*4-3,s.y*4-3,7,7));for(let s of e.ore)i.fillStyle="#6ffff1",i.fillRect(s.x*4-3,s.y*4-3,6,6);return t}function wy(n,e){let i=hi(3072,2304),s=i.getContext("2d"),r=Zs(829+n.id),o=[];for(let h=0;h<4;h++){let p=hi(512,512),f=p.getContext("2d"),u=e.width/2;f.drawImage(e,h%2*u+4,Math.floor(h/2)*u+4,u-8,u-8,0,0,512,512);let g=s.createPattern(p,"repeat");g.setTransform(new DOMMatrix().scale(.03125)),o.push(g)}s.scale(32,32),s.fillStyle=o[n.bio],s.fillRect(0,0,96,72);function a(h,p,f,u){let g=s.createRadialGradient(h,p,0,h,p,f);g.addColorStop(0,u),g.addColorStop(1,u.slice(0,7)+"00"),s.fillStyle=g,s.fillRect(h-f,p-f,f*2,f*2)}for(let h=0;h<680;h++){let p=r()*96,f=r()*72;a(p,f,1+r()*7,["#20180e58","#e1c59949","#3e392a69","#82867144"][h%4])}for(let h of un){a(h.x,h.y,13,"#483524de"),s.save(),s.translate(h.x,h.y),s.globalAlpha=.41,s.fillStyle=o[1],s.fillRect(-7,-6.5,14,13);for(let p=-7;p<7;p++)s.fillStyle="#d8c68c80",s.fillRect(p,-6.4,.53,.088),s.fillRect(p,6.4,.53,.088);s.restore()}function c(h,p,f,u=[]){s.setLineDash(u),s.strokeStyle=f,s.lineWidth=p,s.beginPath(),h.forEach(g=>s.lineTo(g.x,g.y)),s.stroke(),s.setLineDash([])}s.lineJoin="round";for(let h of n.roads)c(h,5.5,"#78654962"),c(h,4.62,"#2625219c"),c(h,4.32,"#b8b19d"),c(h,4.19,o[1]),c(h,3.83,"#252a2960"),c(h,.088,"#d8b269d1",[1.07,.76]);for(let h=0;h<n.tiles.length;h++){let p=Fn(h),f=n.tiles[h],u=p.x-.5,g=p.y-.5;if(f===4){s.fillStyle="#a0947c",s.fillRect(u,g,1,1),s.fillStyle="#303233",s.fillRect(u+.02,g+.02,.97,.97),s.fillStyle=o[1],s.fillRect(u+.04,g+.04,.92,.92);for(let[y,d]of[[1,0],[-1,0],[0,1],[0,-1]])n.tiles[h+y+96*d]===2&&c([xe(p.x+y*.42-d*.5,p.y+d*.42-y*.5),xe(p.x+y*.42+d*.5,p.y+d*.42+y*.5)],.11,"#ffbc52",[.36,.21])}else if(f===1&&r()<.23){let y=[p];for(let d=0;d<8;d++)y.push(xe(y[d].x+r()*.4-.13,y[d].y+r()*.6-.29));c(y,.038,"#11151588")}else if(f===2){a(u+.5,g+.5,1.42,"#665d47aa");for(let y of[1,-1,96,-96])[2,4].includes(n.tiles[h+y])||a(p.x,p.y,1.4,"#85a6a366")}}for(let h=0;h<200;h++){let p=r()*96,f=r()*72,u=.2+r()*.62;if(n.tiles[Nt(xe(p,f))]!==2){a(p,f,u*1.6,"#211e17ce"),a(p,f+.17,u,"#937e5f93"),a(p,f,u*.82,"#191a17e5");for(let g=0;g<20;g++)s.fillStyle="#1c1a1780",s.fillRect(p+(r()-.5)*2.8*u,f+(r()-.5)*2.8*u,r()*.13,.09)}}for(let h=0;h<110;h++){let p=Fn(Math.floor(r()*n.tiles.length));if(n.tiles[Nt(p)]===1){s.save(),s.translate(p.x,p.y),s.rotate(r()-.5);for(let f of[-.52,.52])c([xe(-2,f),xe(0,f),xe(3,f+.3)],.127,"#18161566",[.16,.05]);s.restore()}}for(let h of n.props)a(h.x,h.y,h.ruin?4:2.7,"#10130ceb");for(let h of n.posts)a(h.x,h.y,4,"#191e21cb"),s.strokeStyle="#f2d082aa",s.lineWidth=.08,s.beginPath(),s.arc(h.x,h.y,3.8,0,7),s.stroke();for(let h of n.ore)a(h.x,h.y,2.8,"#142426fa");for(let h=0;h<33e3;h++){let p=r()*96,f=r()*72;s.fillStyle=h%2?"#17191242":"#fff1bd42",s.fillRect(p,f,r()*.15,.046)}let l=new ii(i);return l.colorSpace=Ut,l.anisotropy=8,l}function qd(n,e,t){let i=new ti,s=Zs(471+n.id),r=1,o=new Yt(new si(96,72),new us({map:wy(n,e),roughness:1}));o.rotation.x=-Math.PI/2,o.position.set(96/2,0,72/2),o.receiveShadow=!0,i.add(o);let a=[],c=[],l=new Map,h=[[],[],[],[]],p=[];function f(_,M,A=1,S=0){let x=new at().makeRotationY(S).scale(new U(A,A,A)).setPosition(M.x,0,M.y);for(let T of _.children)l.has(T)||l.set(T,[]),l.get(T).push(x)}for(let _=0;_<n.tiles.length;_++){let M=Fn(_),A=n.tiles[_];A===3&&f(Ir("rock",n.bio),M,1+s()*.65,s()*6),n.rivers.length&&(A===2||[1,-1,96,-96,97,95,-95,-97].some(S=>n.tiles[_+S]===2))&&c.push(M)}for(let _ of n.props)if(_.ruin)f(Ir("ruin",n.bio,Math.floor(_.s*5)),_,.88+.15*s(),0);else if(n.bio===2||n.bio===1)f(Ir("rock",n.bio),_,.3+s()*.69,_.a);else for(let M=0;M<3;M++)h[0].push([_.x+s()*1.94-1,_.y+s()*1.85-.95,2.6+s()*3.35]);for(let _=0;_<(n.bio===3?440:1180);_++){let M=s()*96,A=s()*72,S=xe(M,A),x=n.tiles[Nt(S)];un.some(T=>Math.abs(M-T.x)<7.2&&Math.abs(A-T.y)<6.7)||(!x&&s()>.25&&h[n.bio===3||s()<.19?3:1].push([M,A,.39+s()**2*1.6]),x===1&&_%10===0&&h[2].push([M,A,1.65+s()*.7]),(x===3||x===2&&n.tiles[Nt(S)+1]===0)&&h[3].push([M,A,1.73+s()]))}let u=hi(1240,1240),g=u.getContext("2d");g.drawImage(t,0,0,1240,1240);let y=g.getImageData(0,0,1240,1240),d=y.data;for(let _=0;_<d.length;_+=4){let M=Math.min(d[_],d[_+2])-d[_+1];M>21&&(d[_+3]=Math.max(0,255-(M-21)*6),d[_]=Math.min(d[_],d[_+1]+22),d[_+2]=Math.min(d[_+2],d[_+1]+6))}g.putImageData(y,0,0);for(let[_,M]of h.entries()){let A=hi(600,600);A.getContext("2d").drawImage(u,_%2*620+10,Math.floor(_/2)*620+10,600,600,0,0,600,600);let S=new ii(A);S.colorSpace=Ut,S.anisotropy=4;let x=new si(1,1);x.rotateX(-.74);let T=new Ti({map:S,side:Wn,alphaTest:.48,color:_===0?11189157:_===1?9734260:12434355});p.push(S,x,T),m(x,T,M.map(([I,R,N],F)=>new at().makeScale((F%2?-1:1)*N,N,N).setPosition(I,N*.34,R-.15*N)))}for(let _ of n.ore)f(Ir("ore",n.bio),_,1.2);for(let _ of n.posts)f(Ir("post",n.bio),_);function m(_,M,A,S=!0){let x=new uo(_,M,A.length);A.forEach((T,I)=>x.setMatrixAt(I,T)),S&&a.push([x,A]),x.receiveShadow=!0,x.castShadow=S,i.add(x)}for(let[_,M]of l)m(_.geometry,_.material,M);let v;if(c.length){let _=hi(96,72),M=_.getContext("2d");for(let x=0;x<n.tiles.length;x++)n.tiles[x]===2&&(M.fillStyle="#fff",M.fillRect(x%96,Math.floor(x/96),1,1));let A=new ii(_);A.generateMipmaps=!1,A.minFilter=Qt,p.push(A),v=new Hn({uniforms:{time:{value:0},alpha:{value:A}},vertexShader:"varying vec3 v;void main(){vec4 p=instanceMatrix*vec4(position,1.);v=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 v;uniform float time;uniform sampler2D alpha;
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(dot(i,vec2(31.2,75.4))+vec4(0.,31.2,75.4,106.6))*43758.45);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
 void main(){
 vec2 uv=vec2(v.x/96.,1.-v.z/72.);
 float a0=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)a0+=texture2D(alpha,uv+vec2(float(i)*.005,float(j)*.006)).a;
 float edge=a0/9.+noise(v.xz*5.)*.08+noise(v.xz*2.+time*.15)*.07;
 if(edge<.44)discard;
 vec2 p=v.xz*vec2(2.,8.);float a=noise(p+time*.52)*.6+noise(2.5*p-time)*.24+noise(p*.22+time*.2)*.36;
 vec3 col=mix(vec3(.014,.062,.077),vec3(.075,.235,.28),a)+smoothstep(.86,1.06,a)*.34;col+=vec3(.21,.28,.24)*(1.-smoothstep(.42,.88,edge));gl_FragColor=vec4(col,smoothstep(.44,.68,edge)*.99);
 #include <colorspace_fragment>
 }`,transparent:!0});let S=new si(1.005,1.005);S.rotateX(-Math.PI/2),m(S,v,c.map(x=>new at().makeTranslation(x.x,.034,x.y)),!1)}return{g:i,sea:v,land:o,clearSites(_){for(let[M,A]of a){let S=0;for(let x of A){let T=x.elements[12],I=x.elements[14];_.some(R=>Math.abs(R.x-T)<R.r&&Math.abs(R.y-I)<R.r)||M.setMatrixAt(S++,x)}M.count=S,M.instanceMatrix.needsUpdate=!0,M.boundingSphere=null}},dispose(){for(let _ of i.children)_.isInstancedMesh&&_.dispose();p.forEach(_=>_.dispose()),o.material.map.dispose(),o.material.dispose(),o.geometry.dispose(),v&&(i.children.at(-1).geometry.dispose(),v.dispose())}}}var ou=n=>document.querySelector(n),Ty=Math.PI,Yd=.83,di=Math.sin(Yd),Zd=Math.cos(Yd),se={x:17,y:53,z:1,u:30},oc=new Map,au=new Map;var Jd,vn,Lr,Zi,$d,vs,ac,qn,kt,zt,be,It;var Kd,Ay,lc,jd,lu,fi;var cu=["#ffbb48","#63edff","#ff5c41"];async function Qd(){let n=await Promise.all(["ground","metal","foliage","chitin"].map(async e=>{let t=new Image;return t.src="media/"+e+".webp",await t.decode(),t}));$d=n[0],Jd=n[2],Wd(n[1],n[3]),vn=new Ql({canvas:ou("#scene"),antialias:!0,alpha:!0,powerPreference:"high-performance"}),vn.shadowMap.enabled=!0,vn.shadowMap.type=Os,Zi=new xr,Zi.background=new Ze(1383971),Lr=new ms(-1,1,1,-1,1,235),ac=new Mr(14018047,9074523,1.32),qn=new Fs(16769453,2.39),qn.castShadow=!0,qn.shadow.mapSize.set(2048,2048),qn.shadow.bias=-23e-5,qn.shadow.normalBias=.03,Object.assign(qn.shadow.camera,{left:-37,right:37,top:37,bottom:-37,near:1,far:150}),Zi.add(ac,qn,qn.target),be=ou("#hud").getContext("2d"),It=ou("#radar").getContext("2d"),Ay=hi(96,72),lc=hi(96,72)}function ep(n){if(au.has(n))return au.get(n);let e=Ne[n],t=ru(e).clone(),i=new xr,s=new ms(-1.1,1.1,.73,-.73,.1,60);i.add(new Mr(14742527,7431253,1.81),t);let r=new Fs(16771268,3.23);r.position.set(3,7,4),i.add(r);let o=new Fs(cu[e.side],2.1);o.position.set(-2,1,-3),i.add(o);let a=new Vn().setFromObject(t),c=a.getSize(new U),l=a.getCenter(new U);t.position.copy(l).negate(),s.position.set(4,e.house?4:2.22,7),s.lookAt(0,0,0),s.zoom=Math.min(1.99/(c.x*.82+c.z*.5),1.34/(c.y*.93+c.z*(e.house?.4:.18)+c.x*.12)),s.updateProjectionMatrix();let h=hi(180,120),p=h.getContext("2d"),f=vn.getSize(new Xe),u=vn.getPixelRatio();vn.setPixelRatio(1),vn.setSize(180,120,!1),vn.render(i,s),p.drawImage(vn.domElement,0,0),vn.setPixelRatio(u),vn.setSize(f.x,f.y,!1);let g=h.toDataURL("image/webp",.92);return au.set(n,g),g}function hc(n=un[0]){se.z=1,se.x=n.x+2,se.y=n.y-1,Xs()}function Xs(){let n=be.canvas,e=Math.min(devicePixelRatio,innerWidth<750?1.5:1.65);kt=n.clientWidth,zt=n.clientHeight,!(!zt||!kt)&&((n.width!==Math.round(kt*e)||n.height!==Math.round(zt*e))&&(vn.setPixelRatio(e),vn.setSize(kt,zt,!1),n.width=Math.round(kt*e),n.height=Math.round(zt*e),be.setTransform(e,0,0,e,0,0)),se.u=Math.max(kt/96,zt/(72*di),Math.min(kt/(kt<600?22:35),zt/21)*se.z),se.dx=kt/2/se.u,se.dy=zt/2/di/se.u,se.x=Kt(se.x,se.dx,96-se.dx),se.y=Kt(se.y,se.dy,72-se.dy))}var ln=(n,e=0)=>xe(kt/2+(n.x-se.x)*se.u,zt/2+((n.y-se.y)*di-e*Zd)*se.u),Bo=n=>xe((n.x-kt/2)/se.u+se.x,(n.y-zt/2)/se.u/di+se.y);function ko(n,e=xe(kt/2,zt/2)){let t=Bo(e);se.z=Kt(se.z*n,.38,2.65),Xs();let i=Bo(e);se.x+=t.x-i.x,se.y+=t.y-i.y,Xs()}function uc(n){n&&(se.x=n.x,se.y=n.y,Xs())}var cc=n=>Q(n).fly?2.35:Q(n).house?Q(n).rad*.59:Q(n).body==="inf"?.58:.53;function hu(n,e){let t=null,i=1/0;for(let s of n.all){if(!ns(n,s))continue;let r=ln(s,cc(s)),o=Q(s),a=Le(e,r)/(Math.max(14,se.u*(o.rad+.15))*(o.house?1.1:1));a<=1.12&&a<i&&(i=a,t=s)}return t}function Ey(n){vs&&(Zi.remove(vs.g),vs.dispose()),jd=n.id,vs=qd(n,$d,Jd),Zi.add(vs.g),Kd=rc(n.id),lu=-999,fi=n.bio,qn.color.set([16770237,16766880,16768932,16774379][fi]),qn.intensity=[2.52,2.52,2.36,2.02][fi],ac.color.set(fi===2?14803418:13361151),ac.intensity=fi===1?1.61:1.49}var Oo,Rt,Dr;function Ry(n){let e=n.all.filter(t=>t.team&&Q(t).side===2&&Q(t).house&&ns(n,t)).length+"-"+n.rev+"-"+n.scars?.length+"-"+n.scars?.at(-1)?.t;if(!(Dr?.s===n&&e===Dr.revision&&Dr.n===n.all.filter(t=>t.build>0).length)){if(Dr={s:n,rev:n.rev,revision:e,n:n.all.filter(t=>t.build>0).length},!Oo){let t=hi(1536,1152);Rt=t.getContext("2d"),Rt.scale(16,16);let i=new ii(t);i.colorSpace=Ut;let s=new si(96,72);s.rotateX(-Math.PI/2),Oo=new Yt(s,new Ti({map:i,transparent:!0,depthWrite:!1})),Oo.position.set(96/2,.016,72/2),Zi.add(Oo)}Rt.clearRect(0,0,96,72);for(let t of n.all){let i=Q(t);if(!i.house||t.build||i.side!==2||!Cs(t)||t.team!==0&&!ns(n,t))continue;let s=Cs(t);Rt.save(),Rt.translate(t.x,t.y);let r=Rt.createRadialGradient(0,0,.1,0,0,s);r.addColorStop(0,"#32141c95"),r.addColorStop(.58,"#5d1a2434"),r.addColorStop(1,"#41182000"),Rt.fillStyle=r,Rt.fillRect(-s,-s,s*2,s*2);for(let o=0;o<48;o++){Rt.rotate(2.4);let a=0;for(let c=1;c<8;c++){let l=c*s/10,h=Math.sin(o+c*.78)*.35;Rt.strokeStyle=c%2?"#65192164":"#34152075",Rt.lineWidth=.26/c,Rt.beginPath(),Rt.moveTo(l-.1*s,a),a+=h,Rt.lineTo(l,a),Rt.stroke(),c%2===0&&(Rt.lineWidth=.072,Rt.lineTo(l+.06*s,a-h*1.8),Rt.stroke())}}Rt.restore()}for(let t of n.scars||[]){let i=t.r*1.55,s=Rt.createRadialGradient(t.x,t.y,0,t.x,t.y,i);s.addColorStop(0,"#110d0bee"),s.addColorStop(.52,"#18130fc9"),s.addColorStop(1,"#110e0a00"),Rt.fillStyle=s,Rt.fillRect(t.x-i,t.y-i,i*2,i*2);for(let r=1;r<32;r++){let o=i*r*.031;Rt.fillStyle=r%3?"#201c19bb":"#75644a99",Rt.fillRect(t.x+Math.cos(r*12)*o,t.y+Math.sin(r*12)*o,.21,.13)}}Oo.material.map.needsUpdate=!0}}function Cy(n,e,t){jd!==n.map&&Ey(fn(n.map)),(Dr?.s!==n||Dr?.rev!==n.rev)&&vs.clearSites(n.all.filter(i=>Q(i).house).map(i=>({x:i.x,y:i.y,r:Q(i).rad*1.21}))),Ry(n),vs.sea&&(vs.sea.uniforms.time.value=e),Object.assign(Lr,{left:-se.dx,right:se.dx,top:se.dy*di,bottom:-se.dy*di}),Lr.position.set(se.x,109*di,se.y+109*Zd),Lr.lookAt(se.x,0,se.y),Lr.updateProjectionMatrix(),qn.position.set(se.x-38,46,se.y-17),qn.target.position.set(se.x,0,se.y);for(let[i,s]of oc)n.all.includes(s.userData.a)||(Zi.remove(s),oc.delete(i));for(let i of n.all){let s=Q(i),r=ns(n,i),o=oc.get(i.id);if(o&&(o.visible=r),!r)continue;if(o||(o=ru(s).clone(),o.userData.a=i,Zi.add(o),oc.set(i.id,o)),i.kit&&!o.userData.kit){let l=Xd(i.kit).clone();l.position.y={mech:1.62,jam:.99,titan:1.67,brute:1.74,rex:2.27,worm:1.06}[s.key]||1.05,l.scale.setScalar(s.rad),o.add(l),o.userData.kit=!0}let a=s.fly?2.32+.112*Math.sin(4*e+i.id):s.boat?.044*Math.sin(e*2+i.id):0;if(!o.userData.placed||Math.hypot(o.position.x-i.x,o.position.z-i.y)>2||!t)o.position.set(i.x,a,i.y);else{let l=1-Math.exp(-t*25);o.position.x+=(i.x-o.position.x)*l,o.position.y=a,o.position.z+=(i.y-o.position.z)*l}o.userData.placed=!0;let c=-i.angle;if(!s.house){let l=c-o.rotation.y;o.rotation.y+=Math.atan2(Math.sin(l),Math.cos(l))*.31}i.build?o.scale.y=.12+.88*(1-i.build/s.time):o.scale.y=1;for(let l of o.children)l.name==="rotor"&&(l.rotation.y=e*26),l.name==="radar"&&(l.rotation.y=e*.84),l.name==="turret"&&s.house&&(l.rotation.y=c),l.name.startsWith("leg")&&(l.rotation.z=i.walk?Math.sin(e*15+i.id)*Number(l.name.slice(3))*.51:0),l.name.startsWith("wing")&&(l.rotation.x=Math.sin(e*11+i.id)*Number(l.name.slice(4))*.53)}vn.render(Zi,Lr)}function ui(n,e,t,i=1,s=!1){let r=ln(n);be.beginPath(),be.ellipse(r.x,r.y,e*se.u,e*se.u*di,0,0,7),s?(be.fillStyle=t,be.fill()):(be.lineWidth=i,be.strokeStyle=t,be.stroke())}function Hs(n,e,t,i=1){be.strokeStyle=t,be.lineWidth=i,be.beginPath(),be.moveTo(n.x,n.y),be.lineTo(e.x,e.y),be.stroke()}function Ws(n,e,t="#fff"){be.font="bold 12px sans-serif",be.textAlign="center";let i=be.measureText(e).width;be.fillStyle="#0a1015da",be.fillRect(n.x-i/2-5,n.y-13,i+10,19),be.fillStyle=t,be.fillText(e,n.x,n.y)}function Iy(n){if(lu!==n.frame){let e=lc.getContext("2d"),t=e.createImageData(96,72);for(let i=0;i<n.known.length;i++)t.data[4*i]=4,t.data[4*i+1]=13,t.data[4*i+2]=21,t.data[4*i+3]=[222,134,0][n.known[i]];e.putImageData(t,0,0),lu=n.frame}be.drawImage(lc,kt/2-se.x*se.u,zt/2-se.y*se.u*di,96*se.u,72*se.u*di)}function Pr(n,e,t,i){if(e<=0)return;let s=be.createRadialGradient(n.x,n.y,0,n.x,n.y,e);s.addColorStop(0,"#fff3d8"),s.addColorStop(.25,t),s.addColorStop(1,t+"00"),be.globalAlpha=i,be.fillStyle=s,be.fillRect(n.x-e,n.y-e,2*e,2*e),be.globalAlpha=1}function Py(n,e){be.save();let t=(i,s,r,o,a)=>{if(!s||Math.abs(se.x-i.x)>se.dx+4||Math.abs(se.y-i.y)>se.dy+7)return;let c=ln(i,o);a&&Pr(c,r*se.u*(.54+.12*Math.sin(e*15+i.y)),"#ff7112",s*.74);for(let l=0;l<7;l++){let h=(e*.45+l/7+i.x)%1,p=r*se.u*(.19+h*.58),f=c.x+se.u*(h*h*1.86+Math.sin(l*4)*.14),u=c.y-h*se.u*r*2.95,g=be.createRadialGradient(f,u,0,f,u,p);g.addColorStop(0,a?"#2c2724":"#b3a898"),g.addColorStop(1,"#50463c00"),be.globalAlpha=s*(1-h)*.64,be.fillStyle=g,be.fillRect(f-p,u-p,2*p,2*p)}be.globalAlpha=1};for(let i of n.scars||[])n.clock-i.t<13&&t(i,1-(n.clock-i.t)/13,i.r,.16,!0);for(let i of n.all){let s=Q(i);i.build||!ns(n,i)||((s.house||s.body==="armor")&&i.hp<i.max*.45?t(i,1-i.hp/i.max,s.rad,cc(i),!0):i.type==="0grid"?t(xe(i.x+.77,i.y-.5),.45,.8,2.52,!1):i.walk&&s.body==="armor"&&!s.boat&&s.side===0&&t(xe(i.x-Math.cos(i.angle)*.91,i.y-Math.sin(i.angle)*.91),.32,.35,.08,!1))}for(let i of n.fx){if(n.known[Nt(i)]!==2&&n.known[Nt({x:i.tx,y:i.ty})]!==2)continue;let s=ln(i,i.air?2.5:i.high?1.6:.74),r=ln({x:i.tx,y:i.ty},i.up?2.38:.55),o=i.kind,a=1-i.left/i.life,c=(i.r||.8)*se.u;if(o==="cash"){Ws(xe(s.x,s.y-a*33),"+84","#ffe481");continue}if(["boom","blast","spore","emp"].includes(o)){let p=o==="emp"?"#24cafa":o==="spore"?"#93c824":"#ff6b12";Pr(s,c*(.25+a)*1.52,p,Math.min(1,1.6-1.6*a)),ui(i,(i.r||.7)*a,p+"b0",1.6);for(let f=0;f<13;f++){let u=a*c*(.77+f%5*.15),g=Math.sin(f*43)*u,y=Math.cos(f*43)*u*di-c*a*.6;Hs(xe(s.x+g*.87,s.y+y*.87),xe(s.x+g,s.y+y),"#ffde98",1.46),f%4===0&&(be.fillStyle="rgba(45,38,36,"+.34*(1-a)+")",be.beginPath(),be.arc(s.x+g*.5,s.y+y*.68,c*a*.41,0,7),be.fill())}continue}let l={laser:"#50e6ff",arc:"#78eaff",ice:"#9bdfff",acid:"#beff43",heal:"#75ff85",drain:"#fa4671",spike:"#c9f75a",rail:"#ffe4d3"}[o]||"#ffaf40",h=p=>xe(s.x+(r.x-s.x)*p,s.y+(r.y-s.y)*p-(o==="lob"?Math.sin(Ty*p)*se.u*3.4:0));if(o==="arc"){let p=s;for(let f=1;f<11;f++){let u=h(f/10);u.y+=Math.sin(e*44+f*2)*5,Hs(p,u,l,1.7),p=u}}else if(["laser","heal","drain","rail"].includes(o))Hs(s,r,l+"65",6),Hs(s,r,l,2);else if(o==="fire")for(let p=0;p<6;p++)Pr(h((a+p*.14)%1),se.u*.72,"#ff6614",.68);else if(o==="bite")Pr(r,16,l,1-a);else{let p=h(a);Hs(h(Math.max(0,a-.16)),p,l,2),o!=="bullet"&&Pr(p,9,l,1)}Pr(s,se.u*.62,l,(1-a)*.78)}for(let i of n.events)ui(i,i.j?7:5,i.i?"#ff6246":"#91ebff",2),Ws(ln(i),"打击  "+Math.ceil(i.left)+"s");be.restore()}function Ly(n,e,t){for(let i of n.posts){let s=i.owner===-1?"#dedabc":cu[n.teams[i.owner].side];ui(i,3.8,s+"ad",1.8),i.meter>0&&Ws(ln(i,4.8),"占领 "+Math.floor(i.meter*100)+"%")}for(let i of n.all){let s=Q(i),r=e.sel.includes(i),o=i===e.hover;if(!ns(n,i))continue;let a=ln(i,cc(i)+(s.house?s.rad*.7:s.fly?.6:s.body==="inf"?.71:1.08));if(a.x<-85||a.x>kt+85||a.y<-90||a.y>zt+60)continue;let c=i.team?"#ff735f":"#66f9cf";if(r||o){if(ui(i,s.rad*1.21+.12,c,1.6),s.house||i.deploy){let h=Math.max(0,...s.guns.map(p=>Yr(n,i,sn[p])));h&&ui(i,h+s.rad,c+"81")}i.rally&&(Hs(ln(i),ln(i.rally),"#94ffd8"),ui(i.rally,.55,c,2));let l=ln(i);for(let h of i.orders){let p=ln(xi(n,h.target)||h);Hs(l,p,c+"77"),l=p}}if(i.shield&&n.clock-i.lastHit<.45){let l=1-(n.clock-i.lastHit)/.45;be.save(),be.globalAlpha=l;let h=ln(i,cc(i)),p=(s.rad+.22)*se.u,f=be.createRadialGradient(h.x,h.y,0,h.x,h.y,p);f.addColorStop(0,"#75dfff00"),f.addColorStop(.83,"#74deff31"),f.addColorStop(1,"#8ceaffce"),be.fillStyle=f,be.beginPath(),be.arc(h.x,h.y,p,0,7),be.fill(),be.restore()}if(s.house||r||o||i.hp<i.max||i.team){let l=Kt(s.rad*se.u*1.4,17,75),h=a.x-l/2;be.fillStyle="#05090ee6",be.fillRect(h-1,a.y-1,l+2,6),be.fillStyle=i.build?"#ffd579":c,be.fillRect(h,a.y,l*(i.build?1-i.build/s.time:i.hp/i.max),3.5),i.shield&&(be.fillStyle="#5acfff",be.fillRect(h,a.y-3,l*i.shield/i.max*2,2)),i.rank&&(be.fillStyle="#ffd67d",be.fillText(i.rank===2?"◆◆":"◆",h-8,a.y)),n.mode===3&&i.team&&["plant","tech","air","ultimate"].includes(s.key)?Ws(xe(a.x,a.y-10),"◇ "+s.name,"#ffd36e"):i.build||o||s.key==="hq"||i.emp>0?Ws(xe(a.x,a.y-10),i.emp>0?"失能":s.name+(i.build?" "+Math.ceil(i.build)+"s":""),i.team?"#ff9786":"#f4efe2"):i.q.length&&Ws(xe(a.x,a.y-10),Ne[i.q[0].type].name+" "+Math.ceil(i.q[0].left)+"s","#ffca71")}}if(e.build){be.setLineDash([6,6]);for(let i of _i(n))qt(i)&&Q(i).house&&Cs(i)&&ui(i,Cs(i),"#86ffc28c",1.6);if(be.setLineDash([]),e.mouse){let i=Ne[e.build],s=$r(n,0,i,e.mouse),r=s?"#ff6353":"#6dfdb4";ui(e.mouse,i.rad,r+"55",1,!0),ui(e.mouse,i.rad,r,2);let o=ln(e.mouse);Ws(xe(o.x,o.y-40),s||i.name,r)}}if(e.cmd?.startsWith("power")&&e.mouse&&ui(e.mouse,e.cmd==="power0"?5:7,"#ffcd6a",2),e.drag?.box){let{a:i,b:s}=e.drag;be.fillStyle="#80ebb52c",be.strokeStyle="#80ebb5",be.lineWidth=1,be.fillRect(i.x,i.y,s.x-i.x,s.y-i.y),be.strokeRect(i.x,i.y,s.x-i.x,s.y-i.y)}e.ping?.until>t&&ui(e.ping,.4+(e.ping.until-t)*1.6,"#ffce6a",2)}function Dy(n){let e=It.canvas;e.width!==384&&(e.width=384,e.height=288),It.drawImage(Kd,0,0),It.globalAlpha=.58,It.drawImage(lc,0,0,384,288),It.globalAlpha=1;for(let t of n.posts)It.fillStyle=t.owner===-1?"#ffeab2":cu[n.teams[t.owner].side],It.fillRect(t.x*4-6,t.y*4-6,12,12);for(let t of n.all)if(ns(n,t)||ft(t)==="hq"){let i=Q(t).house?6:3.3;It.fillStyle=t.team===0?"#59f7cd":t.team===1?"#ff6254":"#db8fff",It.fillRect(t.x*4-i,t.y*4-i,i*2,i*2),n.mode===3&&t.team&&["plant","tech","air","ultimate"].includes(ft(t))&&(It.strokeStyle="#ffed85",It.lineWidth=3,It.strokeRect(t.x*4-7,t.y*4-7,14,14)),ft(t)==="hq"&&(It.strokeStyle="#fff",It.lineWidth=2,It.strokeRect(t.x*4-9,t.y*4-9,18,18))}for(let t of n.events)It.strokeStyle="#ff6652",It.beginPath(),It.arc(t.x*4,t.y*4,24,0,7),It.stroke();It.lineWidth=2,It.strokeStyle="#ffffff",It.strokeRect((se.x-se.dx)*4,(se.y-se.dy)*4,se.dx*8,se.dy*8)}function uu(n,e,t,i){Xs(),Cy(n,t,i),be.clearRect(0,0,kt,zt),Iy(n);let s=be.createRadialGradient(kt/2,zt/2,zt*.28,kt/2,zt/2,Math.hypot(kt,zt)*.54);s.addColorStop(0,"#00000000"),s.addColorStop(1,"#0d141b77"),be.fillStyle=s,be.fillRect(0,0,kt,zt);for(let r=0;r<(fi===3?230:55);r++){let o=(r*731.31+t*23)%kt,a=(r*123.72+t*(fi===3?41:10))%zt;be.fillStyle=fi===3?"#ffffffad":fi===2?"#ffd7a077":"#fff7dc4f",be.fillRect(o,a,fi===2?5:1.55,fi===3?2.42:1)}Py(n,t),Ly(n,e,t),Dy(n)}var pe=n=>document.querySelector(n),Pn=n=>[...document.querySelectorAll(n)],Ji=pe("dialog"),Di=pe("#hud"),Ss=pe("#radar"),Ny={logo:"M1 21 11 3h4L5 21zm7 0 8-15 8 15h-5l-3-6-3 6z",right:"M3 12h17m-6-6 6 6-6 6",back:"M21 12H4l6-6m-6 6 6 6",home:"M2 12 12 3l10 9M5 10v11h5v-7h4v7h5V10",pause:"M6 5h3v14H6zM15 5h3v14h-3z",gem:"M2 9 8 3h8l6 6-10 13zM2 9h20M8 3l-1 6 5 13 5-13-1-6",bolt:"M14 2 3 14h8l-1 8 11-13h-8z",men:"M3 21v-3a6 6 0 0 1 12 0v3M9 3a3 3 0 1 1-.01 0M17 4a3 3 0 0 1 0 5M17 13q5 1 5 7",book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",volume:"M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14",mute:"M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"},_u=n=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+Ny[n]+'"/></svg>';Pn("[data-icon]").forEach(n=>n.innerHTML=_u(n.dataset.icon));var Ni={get(n){try{return JSON.parse(localStorage.getItem("af2."+n))}catch{return null}},set(n,e){try{return localStorage.setItem("af2."+n,JSON.stringify(e)),!0}catch{return!1}}},Ur=n=>String(Math.floor(n/60)).padStart(2,"0")+":"+String(Math.floor(n%60)).padStart(2,"0"),oe,ie,tp=!1,fu=!1,Ui=!1,qs=1,dc=0,np=0,pu=0,$i=new Set,ip=0,In,Ms=Ni.get("muted")??!1,ct={side:0,rival:2,map:0,mode:0,format:0,difficulty:1,cash:1450,mission:-1,doctrine:0},mu=Ni.get("medals")||{},Uy=["遭遇战","战役模式"],cp=["摧毁所有敌军核心，守住己方总部。","地面战斗单位驻留 7 秒夺取中继站。同时占有两座，累计 75 秒获胜。","抵御进攻直至援军抵达，或提前摧毁所有敌方总部。","摧毁两座敌方高级设施。工厂、科研中心、空军基地和战略设施均计入。"],du=[900,1450,3500,8e3],Vo=0;function yu(n){for(let e of["menu","setup","game"])pe("#"+e).hidden=n!==e}function Or(){Ui=!1,yu("menu"),pe("#tooltip").hidden=!0;let n=Ni.get("save");pe("#resume").hidden=!n,pe("#skirmish").classList.toggle("major",!n),n&&(pe("#resume small").textContent=On[n.map].name+"  "+Ur(n.clock))}function zo(n,e,t,i=ct[n]){return"<label>"+e+'<select id="'+n+'">'+t.map((s,r)=>'<option value="'+r+'" '+(i===r?"selected":"")+">"+s+"</option>").join("")+"</select></label>"}var Fy=n=>"--x:"+n*50+"%;--team:"+hn[n].color,fc=(n,e)=>"<h3><em>0"+n+"</em>"+e+"</h3>",sp=On.map(n=>rc(n.id).toDataURL());function Nr(){yu("setup");let n=pe("#mapbox"),e=n?.parentElement.scrollTop||0,t=n?.scrollLeft||0,i=n?.scrollTop||0,s=pe("#brief").scrollTop,r=hn[ct.side],o=On[ct.map],a=es[ct.mission];pe("#setup h2").textContent=Uy[Vo];let c=zo("difficulty","难度",["新兵","标准","老兵"]),l=zo("format","对战关系",["一对一","三方混战","两方联合进攻你"])+zo("rival","首要对手",hn.map(u=>u.name))+zo("mode","胜利条件",Js)+c+zo("cash","起始资源",du,du.indexOf(ct.cash)),h="<section>"+fc(1,"选择势力")+'<div class="faces">'+hn.map((u,g)=>'<button data-f="'+g+'" class="face '+(ct.side===g?"chosen":"")+'" style="'+Fy(g)+'"><b>'+u.name+"</b></button>").join("")+'</div><div class="description"><h2>'+r.title+"</h2><p>"+r.intro+"</p><small>"+r.passive+'</small><div class="branch">'+Mc[ct.side].map(([u,g],y)=>'<button data-line="'+y+'" class="'+(ct.doctrine===y?"chosen":"")+'">'+u+"</button>").join("")+"</div><small>"+Mc[ct.side][ct.doctrine][1]+'</small><button id="tree">查看科技树　↗</button></div></section>',p="<section>"+fc(2,"选择战场　·　"+On.length)+'<div id="mapbox">'+On.map((u,g)=>'<button data-m="'+g+'" class="'+(g===ct.map?"chosen":"")+'"><img alt="" src="'+sp[g]+'"><b>'+u.name+"<small>"+u.desc+"</small></b></button>").join("")+"</div></section>",f=a?"<section>"+fc(2,"作战档案")+'<div class="chapters">'+es.filter(u=>u.side===ct.side).map(u=>'<button data-mission="'+u.id+'" class="chapter '+(u.id===ct.mission?"chosen":"")+'"><div>0'+(u.id%4+1)+"　"+u.name+"<em>"+(mu[u.id]?"已完成":"")+"</em></div><small>"+On[u.map].name+" · "+Js[u.mode]+"</small></button>").join("")+"</div><p>"+a.story+"</p></section>":"";pe("#brief").innerHTML=h+(a?f:p)+'<section class="settings">'+fc(3,"行动参数")+(o.naval?"<p>港口战区 · 各方拥有船坞和旗舰。舰船可穿越桥洞，沿水道增援。</p>":"")+(a?'<img src="'+sp[o.id]+'" style="width:100%" alt="战场预览">'+c:l)+"<p>"+cp[ct.mode]+"</p></section>",pe("#summary").textContent=r.name+"　 /　 "+o.name+"　 /　 "+Js[ct.mode],n&&pe("#mapbox")&&(pe("#mapbox").parentElement.scrollTop=e,pe("#mapbox").scrollLeft=t),pe("#brief").scrollTop=s,pe("#mapbox")&&(pe("#mapbox").scrollTop=i),a||(pe("#rival").options[ct.side].disabled=!0),pe("#tree").onclick=()=>Fr(ct.side,!1,!0),Pn("[data-line]").forEach(u=>u.onclick=()=>{ct.doctrine=+u.dataset.line,Nr()}),Pn("[data-f]").forEach(u=>u.onclick=()=>{let g=Number(u.dataset.f);if(Vo)return gc(g*4);ct.side=g,ct.rival===g&&(ct.rival=(g+1)%3),Nr()}),Pn("[data-m]").forEach(u=>u.onclick=()=>{ct.map=Number(u.dataset.m),Nr()}),Pn("[data-mission]").forEach(u=>u.onclick=()=>gc(Number(u.dataset.mission))),Pn("#brief select").forEach(u=>u.onchange=()=>{ct[u.id]=u.id==="cash"?du[+u.value]:+u.value,Nr()})}function gc(n){ct=Du(n,ct.difficulty,ct.doctrine),Nr()}pe("#skirmish").onclick=()=>{Vo=0,ct.mission!==-1&&(ct.cash=1450,ct.format=0,ct.mode=0),ct.mission=-1,Nr()};pe("#campaign").onclick=()=>{Vo=1,gc(0)};pe("#back").onclick=Or;pe("#resume").onclick=()=>Xo(Ni.get("save"));pe("#launch").onclick=()=>{let n=()=>Xo(Qo(ct));Ni.get("save")?Ki("开始新的行动？","自动存档会被新战局覆盖。手动存档与战役勋章保留。",[["返回"],["开始",n]]):n()};function Ki(n,e,t,i=!1){$i.clear(),ie&&(ie.drag=null),pe("#tooltip").hidden=!0,Ji.classList.toggle("wide",i),pe("dialog h2").textContent=n,pe("article").innerHTML=e,pe("#actions").replaceChildren(),t.forEach(([s,r],o)=>{let a=document.createElement("button");a.textContent=s,a.onclick=()=>{Ji.close(),r?.()},o===t.length-1&&(a.className="major"),pe("#actions").append(a)}),Ji.open||Ji.showModal(),Ji.scrollTop=0}Ji.oncancel=n=>{oe&&oe.won!==null&&Ui&&n.preventDefault()};function hp(n){return n.guns.map(e=>{let t=sn[e];return t.name+"　"+t.damage+" 伤害 / "+t.range+" 格"+(t.airOnly?" · 仅对空":t.aa?" · 对空":t.waterOnly?" · 仅对水":"")}).join("<br>")}function Fr(n=0,e=!1,t=!1){let i=hn[n],s=kr[n].map(a=>"<tr><td>"+a.name+"<br><small>"+a.cost+" · "+a.time+"s</small></td><td>"+a.needs.map(c=>Ne[n+c].name).join(" ＋ ")+"</td><td>"+a.role+"<br><small>"+hp(a)+"</small></td></tr>").join(""),o=t?"<p>"+i.passive+"</p><table>"+s+"</table><h3>战地研究</h3>"+Ys[n].map(a=>a.join("　")).join(`
`)+"<h3>武器改装</h3>"+kr[n].filter(Hr).map(a=>a.name).join("、")+` 可在选中后改装，额外挂载一件武器。
`+Vr[n].map(([a,c,l,h])=>sn[a].name+" · "+l+"　"+h+"　"+Ne[n+"tech"].name+" ＋ "+Ne[n+c].name).join(`
`)+"<h3>指挥能力</h3>"+Gr[n].map(a=>a.join("　")).join(`
`):`<b>势力特技</b>
北境工兵点选耐久低于一半的敌方建筑即可接管，总部除外。研究所的相位中继机可飞往空地展开为聚变堆，感染军团的播种囊能涉水扎根为孵化池。

<b>第一道命令</b>
点「步兵」排队训练。建造装甲工厂与科研设施，保持供能和人口富余。用小地图定位敌方红色、紫色核心，先让地面部队抢下中继站，每座每秒提供 4 资源。

<b>指挥</b>
左键单选或拖框，双击选同类，Shift 加选或追加路径。点地面沿途交战，右键强制移动，点敌人集火。A 攻击移动，P 巡逻，G 驻守，S 停止，X 散开，D 部署或卸载。选中步兵右击运输工具或己方核心可进驻，每名乘员使火力提升 20%。

<b>编队与视野</b>
F 全选战斗部队，T 选同类，Ctrl + 1–9 编队，按数字召回，双按居中。方向键或右键拖动平移，滚轮缩放，H 回基地，空格跳到警报。手机拖动地图，用框选按钮选择部队。

<b>经营</b>
点建筑卡再选择空地。双击生产建筑查看其部队，选中建筑后点地面设集结点。点生产卡排队，右键取消，或选中工厂点队列退款。B 切换建造，Esc 取消或暂停。缺能时塔台停火，训练减速。研究中心和战略设施分别解锁两项技能。

<b>作战</b>
击杀会晋升单位。选中坦克、切割机甲或巨噬兽等单位，点「武器改装」选择永久副武器。部署可强化部分重武器的射程与射速。飞行器跨越山河，舰船只能走水道，船坞须横跨水岸。侦察兵能识破隐形。`;Ki(t?i.name+" · 科技树":"作战手册",o,[[t?"操作手册":"科技树",()=>Fr(n,e,!t)],["切换势力",()=>Fr((n+1)%3,e,!0)],["关闭"]],!0)}pe("#guide").onclick=()=>Fr();pe("#book").onclick=()=>Fr(oe.teams[0].side,!0);function Ho(n="save"){return!Ui||oe.won!==null?!1:Ni.set(n,{...oe,fx:[]})}function Wo(){if(!Ui||oe.won!==null)return;let n=oe.teams[0],e=Ho(),t=Ni.get("slot");Ki("行动暂停",hn[n.side].name+"　 /　 "+On[oe.map].name+"　 /　 "+Ur(oe.clock)+`
`+(e?"进度已自动保存到本浏览器。":"本地存储不可用，请勿关闭页面。")+(t?`
手动存档　`+On[t.map].name+"　"+Ur(t.clock):""),[["主菜单",Or],["重开",()=>Ki("重新开始？","将放弃本局进度。",[["返回",Wo],["重开",()=>Xo(Qo({...oe,side:n.side}))]])],["手动存档",()=>{Ho("slot")?gt("已手动存档"):gt("保存失败")}],...t?[["读档",()=>Ki("读取手动存档？","当前行动将被替换。",[["取消",Wo],["读取",()=>Xo(t)]])]]:[],["继续作战"]])}pe("#pause").onclick=Wo;function Oy(){Pt(),Ni.set("save",null);let n=oe.teams[0],e=es[oe.mission];oe.won&&e&&(mu[e.id]=!0,Ni.set("medals",mu));let t=oe.won&&e&&e.id<11;Ki(oe.won?"行动胜利":"行动失败",(e&&oe.won?e.ending+`

`:"")+On[oe.map].name+"　 /　 "+Ur(oe.clock)+`
击毁 `+n.kills+"　损失 "+n.lost+"　资源收入 "+Math.floor(n.earned),[["主菜单",Or],["再战",()=>Xo(Qo({...oe,side:n.side}))],...t?[["下一战",()=>{Ui=!1,Vo=1,gc(e.id+1)}]]:[]]),pi(oe.won?760:150,.8,.1)}function gt(n){pe("#notice").textContent=n,clearTimeout(gt.timer),gt.timer=setTimeout(()=>pe("#notice").textContent="",2400)}function pi(n,e=.12,t=.035,i=!1){if(!In||Ms)return;let s=In.currentTime,r=In.createGain(),o=In.createOscillator();if(o.type=i?"triangle":"sine",o.frequency.setValueAtTime(n,s),o.frequency.exponentialRampToValueAtTime(n*.32,s+e),r.gain.setValueAtTime(t,s),r.gain.exponentialRampToValueAtTime(1e-4,s+e),o.connect(r).connect(In.destination),o.start(),o.stop(s+e),i){let a=In.createBuffer(1,Math.ceil(In.sampleRate*e),In.sampleRate),c=a.getChannelData(0);for(let p=0;p<c.length;p++)c[p]=Math.random()*2-1;let l=In.createBufferSource(),h=In.createBiquadFilter();h.frequency.value=n*5,l.buffer=a,l.connect(h).connect(r),l.start()}}window.addEventListener("pointerdown",()=>{window.AudioContext&&!Ms&&(In??=new AudioContext,In.state==="suspended"&&In.resume())});pe("#audio").onclick=()=>{Ms=!Ms,Ni.set("muted",Ms),pe("#audio").innerHTML=_u(Ms?"mute":"volume"),pi(520)};pe("#audio").innerHTML=_u(Ms?"mute":"volume");pe("#rate").onclick=()=>{qs=qs===1?2:qs===2?3:qs===3?.5:1,pe("#rate").textContent=qs+"×"};var up=0;async function Xo(n){if(!(fu||!n)){fu=!0,Ui=!1,pe("#loader").hidden=!1,await new Promise(e=>setTimeout(e,30));try{tp||(await Qd(),tp=!0),oe=n,up++,mc=0,Li.clear(),$i.clear(),xu=0,Go=0,ie={sel:[],tab:0,groups:{},edge:xe(0,0)},qs=1,pe("#rate").textContent="1×",pe("#where").textContent=On[oe.map].name+"　/　"+Js[oe.mode],pe("#resource small").textContent=hn[oe.teams[0].side].res,pe("#notice").textContent="",pe("#tooltip").hidden=!0,yu("game"),ta(oe),hc(),Ui=!0,zy(),xc(0),Vy(),Pt(),uu(oe,ie,performance.now()/1e3),dc=pu=performance.now(),Ho(),pi(660,.19),es[oe.mission]?gt(es[oe.mission].name+" · "+cp[oe.mode]):oe.clock||gt("全选 → 进攻 → 点小地图下令　·　右上角查看手册")}catch(e){console.error(e),Or(),Ki("未能建立战场","需要支持 WebGL 2 的浏览器。请开启图形加速或使用经典版。",[["经典版",()=>location.href="classic/"],["返回"]])}finally{fu=!1,pe("#loader").hidden=!0}}}var By=["建造","防御","步兵","载具","海空","科技"],ky=n=>n.house?n.group?1:0:n.factory==="camp"?2:["mine","plant"].includes(n.factory)?3:4,pc=[],gu="QWERYUIOL",rp="";function zy(){pe("#tabs").innerHTML=By.map((n,e)=>'<button data-tab="'+e+'">'+n+"</button>").join(""),Pn("#tabs button").forEach((n,e)=>n.onclick=()=>xc(e))}function Mn(){ie.build=null,ie.cmd=null,ie.boxing=!1,ie.drag=null,pe("#hint").textContent=""}function xc(n){Mn(),ie.tab=n,pe("#tooltip").hidden=!0,pe("#cards").scrollTop=0,Pn("#tabs button").forEach((t,i)=>t.classList.toggle("chosen",i===n));let e=oe.teams[0].side;pc=kr[e].filter(t=>ky(t)===n&&t.key!=="hq"),pe("#cards").innerHTML=n===5?Ys[e].map(([t,i],s)=>'<button class="upgrade"><b>'+t+"</b><small>"+i+'</small><small class="state"></small></button>').join("")+'<button class="upgrade" id="treeIn">科技树与武器表 ↗</button>':pc.map((t,i)=>'<button data-type="'+t.id+'"><img draggable="false" alt="" src="'+ep(t.id)+'"><kbd>'+gu[i]+"</kbd><span>"+t.name+"<small>"+t.cost+"</small></span><em></em><u></u></button>").join(""),Pn("#cards button").forEach((t,i)=>{if(n===5){t.onclick=()=>{if(i===3)return Fr(e,!0,!0);gt(Dc(oe,0,i)||"研究开始"),Pt()};return}let s=pc[i];t.onclick=()=>dp(s),t.oncontextmenu=r=>{r.preventDefault(),Gy(s)},t.onpointerenter=r=>{if(r.pointerType==="touch")return;let o=ts(oe,0,s);fp(t,"<b>"+s.name+"</b>　"+s.time+"s　"+s.hp+` HP
`+s.role+`
`+hp(s)+"<small>"+(o||s.needs.map(a=>Ne[e+a].name).join(" ＋ "))+(s.power?"　供能 "+(s.power>0?"+":"")+s.power:"")+"</small>")},t.onpointerleave=()=>pe("#tooltip").hidden=!0}),Pt()}function fp(n,e){let t=n.getBoundingClientRect(),i=pe("#tooltip");i.innerHTML=e,i.hidden=!1,i.style.left=Math.max(8,t.left-248)+"px",i.style.top=Kt(t.top,8,innerHeight-i.offsetHeight-12)+"px"}function Gy(n){let e=_i(oe).reverse().find(t=>t.q.some(i=>i.type===n.id));e?(ea(oe,e,e.q.findLastIndex(t=>t.type===n.id)),gt("取消生产，资源已返还")):Mn(),Pt()}function dp(n){if(!n)return;let e=ie.build;if(Mn(),e===n.id)return Pt();let t=ts(oe,0,n);if(t)return gt(t);if(n.house)ie.build=n.id,pe("#hint").textContent="选择空地 · "+n.name+"　"+n.role;else{let i=qr(oe,0,n,ie.sel[0]?.id);if(i)return gt(i);gt(n.name+" 加入队列 · "+n.time+"s")}pi(544),Pt()}function pp(n){let e=oe.teams[0],t=Bi(oe);if(ie.cmd==="power"+n)return Mn(),Pt();if(!t.have.has(n?"ultimate":"tech"))return gt("需要"+Ne[e.side+(n?"ultimate":"tech")].name);if(e.cool[n]>0)return gt("充能中 · "+Math.ceil(e.cool[n])+"s");if(!t.online)return gt("请恢复供能");Mn(),ie.cmd="power"+n,pe("#hint").textContent=Gr[e.side][n][1]+" · 指定可见区域",Pt()}for(let n of[0,1]){let e=pe("#p"+n);e.onclick=()=>pp(n),e.onpointerenter=t=>{t.pointerType!=="touch"&&fp(e,Gr[oe.teams[0].side][n].join(`
`))},e.onpointerleave=()=>pe("#tooltip").hidden=!0}function Vy(){let n=[["all","全选","F"],["box","框选",""],["attack","进攻","A"],["move","移动","M"],["patrol","巡逻","P"],["hold","驻守","G"],["stop","停止","S"],["deploy","部署","D"],["spread","散开","X"],["cancel","取消","Esc"]];pe("#orders").innerHTML=n.map(([e,t,i])=>'<button data-c="'+e+'">'+t+"<kbd>"+i+"</kbd></button>").join(""),Pn("#orders button").forEach(e=>e.onclick=()=>vu(e.dataset.c))}function ji(n){Mn(),ie.sel=n.filter(e=>e?.team===0&&!e.in&&e.hp>0),ie.sel.length&&pi(600,.06),Pt()}function vu(n){let e=ie.cmd;if(Mn(),n==="all")return ji(jo(oe));if(n==="cancel")e||(ie.sel=[]);else if(n==="box")ie.boxing=!0,ie.cmd=n,pe("#hint").textContent="拖动框选部队";else if(ie.sel.length)if(n==="deploy"){let t=Uc(oe,ie.sel);gt(t||"重武器切换部署，运输单位卸载")}else n==="spread"?ie.sel.forEach((t,i)=>{Q(t).speed&&jt(oe,[t],"move",xe(t.x+Math.cos(i*2.4)*3,t.y+Math.sin(i*2.4)*3))}):["hold","stop"].includes(n)?(jt(oe,ie.sel,n,ie.sel[0]),gt(n==="hold"?"原地防御":"已停止")):(ie.cmd=n,pe("#hint").textContent={attack:"指定攻击推进方向",move:"指定强制移动位置",patrol:"指定往返巡逻终点"}[n]);else return gt("请先选择部队");Pt()}function Hy(){let n=ie.sel[0],e=pe("#selection"),t=n?oe.all.filter(s=>s.in===n.id).length:0,i=up+"-"+ie.sel.map(s=>s.id).join(",")+"-"+[n?.kit,n?.repair,n?.deploy,n?.stance,n?.rank,n?.q.map(s=>s.type),t].join(".");if(i!==rp){if(rp=i,e.innerHTML="",!n)return;let s=Q(n),r=(a,c)=>{let l=document.createElement("button");l.textContent=a,l.onclick=c,e.append(l)},o=document.createElement("span");if(o.innerHTML=(ie.sel.length>1?"已选 "+ie.sel.length+" 单位":s.name+(n.kit?" · "+sn[n.kit].name:"")+(n.deploy?" · 已部署":n.stance==="hold"?" · 驻守":""))+'<small id="hp"></small>',e.append(o),ie.sel.some(a=>Q(a).body==="inf")&&r("进驻",()=>{Mn(),ie.cmd="load",pe("#hint").textContent="选择运输单位或总部",Pt()}),ie.sel.length===1)s.house&&(n.build&&s.key!=="hq"&&r("取消建造",()=>{Lc(oe,n),ji([])}),n.build||(r(n.repair?"停修":"维修",()=>{n.repair=!n.repair,Pt()}),s.key!=="hq"&&r("出售",()=>Ki("出售"+s.name+"？","按建筑剩余耐久返还部分资源，生产队列全额退回。",[["取消"],["出售",()=>{Lc(oe,n),ji([])}]])),n.q.length&&r("取消队尾 ×"+n.q.length,()=>{ea(oe,n,n.q.length-1),Pt()}))),Hr(s)&&!n.kit&&!n.temporary&&s.side===oe.teams[0].side&&r("武器改装",()=>{let a=Vr[s.side],c=Ne[s.side+"tech"].name,l=`每个单位只能加装一次，原有武器保留。
`+a.map(([h,p,f,u],g)=>{let y=sn[h];return`
<b>`+y.name+"　·　"+f+`</b>
`+u+"　"+y.damage+" 伤害 / "+y.range+` 格
`+c+" ＋ "+Ne[s.side+p].name+"　"+(Pc(oe,n,g,!0)||"可用")}).join(`
`);Ki(s.name+" · 武器改装",l,[["返回"],...a.map(([h],p)=>[sn[h].name,()=>{let f=Pc(oe,n,p);f&&gt(f),Pt()}])])}),s.root&&r("展开",()=>vu("deploy")),s.slots&&t&&r("卸载 "+t,()=>{Uc(oe,[n]),Pt()});else{let a={};for(let c of ie.sel)a[c.type]=(a[c.type]||0)+1;for(let[c,l]of Object.entries(a).slice(0,3))r(Ne[c].name+" "+l,()=>ji(ie.sel.filter(h=>h.type===c)))}}n&&pe("#hp")&&(pe("#hp").textContent=ie.sel.length===1?Math.ceil(n.hp)+" / "+Math.round(n.max)+"　"+(n.q.length?Ne[n.q[0].type].name+" "+Math.ceil(n.q[0].left)+"s":n.build?"施工中":Q(n).role):"点地面推进 · 点敌人集火")}function Pt(){ie.sel=ie.sel.filter(s=>s.hp>0&&!s.in&&s.team===0);let n=Bi(oe),e=n.team,t=e.side;pe("#clock").textContent=Ur(oe.clock),pe("#money").textContent=Math.floor(e.money),pe("#pop").textContent=n.pop+"/"+n.limit,pe("#power").textContent=n.load+"/"+n.output,pe("#supply").classList.toggle("off",!n.online);let i=["摧毁敌方核心　"+oe.teams.slice(1).filter(s=>s.out).length+" / "+(oe.teams.length-1),"占领两站　"+Math.floor(e.hold)+" / 75 秒　敌 "+Math.floor(Math.max(...oe.teams.slice(1).map(s=>s.hold))),"守住总部　"+Ur(Math.ceil(oe.timeLimit-oe.clock)),"摧毁高级设施　"+oe.sabotage+" / 2"][oe.mode];pe("#objective").innerHTML="<small>"+(es[oe.mission]?.name||hn[t].name)+"　 /　 "+Js[oe.mode]+"</small>"+i,pe("#feed").innerHTML=oe.news.filter(s=>oe.clock-s.time<9).slice(0,2).map(s=>s.text).join("<br>");for(let s of Pn("#cards button[data-type]")){let r=Ne[s.dataset.type],o=n.list.flatMap(l=>l.q).filter(l=>l.type===r.id),a=n.list.filter(l=>l.type===r.id&&l.build),c=ts(oe,0,r,n);s.classList.toggle("dim",!!c),s.classList.toggle("armed",ie.build===r.id),s.querySelector("em").textContent=a.length?Math.ceil(a[0].build)+"s":o.length?"×"+o.length:c.startsWith("需要")?"未解锁":"",s.querySelector("u").style.width=o.length||a.length?100*(1-(o[0]?.left||a[0]?.build||0)/r.time)+"%":"0%"}Pn(".upgrade .state").forEach((s,r)=>s.textContent=e.up[r]?"已完成":e.study?.j===r?Math.ceil(e.study.left)+" 秒":"420 · 24s"),pe("#tech").textContent=n.online?e.study?Ys[t][e.study.j][0]+"  "+Math.ceil(e.study.left)+"s":"击毁 "+e.kills+"　中继站 "+oe.posts.filter(s=>s.owner===0).length+"/3　·　"+hn[t].name:"供能不足 · 塔台暂停 / 生产减速";for(let s of[0,1]){let r=pe("#p"+s),o=s?"ultimate":"tech";r.innerHTML=Gr[t][s][0]+"<small>"+(n.have.has(o)?e.cool[s]>0?Math.ceil(e.cool[s])+"s":"就绪":Ne[t+o].name)+"</small>",r.classList.toggle("armed",ie.cmd==="power"+s)}for(let s of Pn("#orders button"))s.classList.toggle("armed",s.dataset.c===ie.cmd);Hy()}var qo=(n,e=Di)=>{let t=e.getBoundingClientRect();return xe(n.clientX-t.left,n.clientY-t.top)};function mp(n=ie.sel[0]){n&&ji(_i(oe).filter(e=>n.type===e.type&&!e.in&&Math.abs(e.x-se.x)<se.dx&&Math.abs(e.y-se.y)<se.dy))}function Wy(n,e,t,i=!1){let s=Bo(n),r=hu(oe,n);if(e&&(ie.build||ie.cmd))return Mn(),Pt();if(ie.build){let o=Ne[ie.build],a=Ko(oe,0,o,s);return a?gt(a):(t||Mn(),pi(265),Pt())}if(ie.cmd?.startsWith("power")){let o=Zr(oe,0,+ie.cmd.at(-1),s,ie.sel.filter(a=>Q(a).speed));return o?gt(o):(Mn(),pi(290,.28),Pt())}if(r&&r.team===0&&!ie.cmd&&!e){if(i)if(Q(r).house){let o=ft(r);xc({camp:2,plant:3,air:4,dock:4,tech:5}[o]??0),ji([r])}else mp(r);else ji(t&&Q(r).speed?ie.sel.includes(r)?ie.sel.filter(o=>r!==o):[...ie.sel.filter(o=>Q(o).speed),r]:[r]);return}if(!ie.sel.length){r&&gt(Q(r).name+" · "+Math.ceil(r.hp)+" HP　"+Q(r).role);return}if(ie.cmd==="load"&&(!r||r.team||!Q(r).slots))return gt("选择己方运输单位或总部");if(r&&!r.team&&Q(r).slots&&(e||ie.cmd==="load")){let o=ie.sel.filter(a=>Q(a).body==="inf");if(!o.length)return gt("需要选择步兵");jt(oe,o,"load",s,r,t)}else r?.team&&ie.cmd!=="move"?jt(oe,ie.sel,"focus",s,r,t):(jt(oe,ie.sel,ie.cmd||(e?"move":"attack"),s,null,t),Q(ie.sel[0]).house&&gt("集结点已更新"));ie.ping={...s,until:performance.now()/1e3+.6},t||Mn(),pi(390,.115),Pt()}var xu=0,op=xe(-99,-99),Li=new Map,Go=0;Di.oncontextmenu=n=>n.preventDefault();Di.onpointerdown=n=>{let e=qo(n);if(n.isTrusted&&Di.setPointerCapture(n.pointerId),Li.set(n.pointerId,e),Li.size>=2){ie.drag=null,Go=Le(...Li.values());return}ie.drag={a:e,b:e,x:se.x,y:se.y,pan:!ie.boxing&&(n.button!==0||n.pointerType!=="mouse"||ie.build||ie.cmd),right:n.button===2}};Di.onpointermove=n=>{if(!ie)return;let e=qo(n);if(Li.has(n.pointerId)&&Li.set(n.pointerId,e),Li.size>=2){let i=Le(...Li.values());Go>4&&ko(i/Go,e),Go=i;return}ie.mouse=Bo(e),ie.hover=n.pointerType==="mouse"?hu(oe,e):null;let t=ie.drag;ie.edge=xe(n.pointerType==="mouse"&&e.x<6?-1:0,n.pointerType==="mouse"&&e.y>Di.clientHeight-6?1:0),t&&(t.b=e,!(!t.moved&&Le(t.a,e)<6)&&(t.moved=!0,t.pan?(se.x=t.x+(t.a.x-e.x)/se.u,se.y=t.y+(t.a.y-e.y)/se.u/Math.sin(.83),Xs()):t.box=!0))};Di.onpointerup=n=>{Li.delete(n.pointerId);let e=ie.drag;if(ie.drag=null,!e)return;let t=qo(n),i=performance.now();if(e.box){let s=jo(oe).filter(r=>{let o=ln(r,Q(r).fly?2.3:.53);return(o.x-e.a.x)*(o.x-t.x)<=0&&(o.y-e.a.y)*(o.y-t.y)<=0});ji(n.shiftKey?[...new Set([...ie.sel,...s])]:s)}else e.moved||(Wy(t,e.right,n.shiftKey,i-xu<320&&Le(t,op)<9),xu=i,op=t);n.pointerType!=="mouse"&&(ie.mouse=null)};Di.onpointercancel=()=>{ie.drag=null,Li.clear()};Di.onpointerleave=()=>{ie.edge=xe(0,0),ie.mouse=null,ie.hover=null};Di.onwheel=n=>{n.preventDefault(),ko(n.deltaY<0?1.15:1/1.15,qo(n))};function gp(n){let e=qo(n,Ss),t=xe(Kt(e.x*96/Ss.clientWidth,.1,96-.1),Kt(e.y*72/Ss.clientHeight,.1,72-.1));if(n.button===2||ie.cmd&&ie.cmd!=="box"){if(ie.cmd==="load")return gt("在主战场点击运输单位或总部");if(ie.cmd?.startsWith("power")){let i=Zr(oe,0,+ie.cmd.at(-1),t,ie.sel);i&&gt(i)}else jt(oe,ie.sel,ie.cmd||"attack",t,null,n.shiftKey);return Mn(),Pt()}uc(t)}Ss.oncontextmenu=n=>n.preventDefault();Ss.onpointerdown=n=>{n.isTrusted&&n.button===0&&!ie.cmd&&Ss.setPointerCapture(n.pointerId),gp(n)};Ss.onpointermove=n=>{Ss.hasPointerCapture(n.pointerId)&&gp(n)};pe("#plus").onclick=()=>ko(1.18);pe("#minus").onclick=()=>ko(1/1.18);pe("#home").onclick=()=>hc();var ap=0,lp="";window.onkeydown=n=>{if(Ji.open)return;if(!Ui){n.key==="Escape"&&Or();return}let e=n.key.toUpperCase();if(e.startsWith("ARROW")){$i.add(e.slice(5)),n.preventDefault();return}if(n.repeat)return;if(/^[1-9]$/.test(e)){if(n.preventDefault(),n.ctrlKey||n.metaKey)oe.groups[e]=ie.sel.map(i=>i.id),gt("编队 "+e+" · "+ie.sel.length+" 个单位");else{let i=(oe.groups[e]||[]).map(s=>xi(oe,s)).filter(s=>s&&s.team===0&&!s.in);i.length?(ji(i),e===lp&&performance.now()-ap<430&&uc(i[0])):gt("按 Ctrl + "+e+" 创建编队"),ap=performance.now(),lp=e}return}if(n.ctrlKey||n.metaKey)return;if(e==="ESCAPE"){n.preventDefault(),ie.build||ie.cmd?(Mn(),Pt()):Wo();return}if(e===" "){n.preventDefault(),uc(oe.danger||un[0]);return}if(e==="H")return hc();if(e==="T")return mp();if(e==="B")return xc(0);if(e==="Z"||e==="C")return pp(e==="Z"?0:1);let t={F:"all",S:"stop",A:"attack",M:"move",P:"patrol",G:"hold",D:"deploy",X:"spread"}[e];t?vu(t):gu.includes(e)&&dp(pc[gu.indexOf(e)])};window.onkeyup=n=>$i.delete(n.key.toUpperCase().slice(5));window.onblur=()=>{$i.clear(),ie&&(ie.edge=xe(0,0))};window.onpagehide=()=>Ho();document.onvisibilitychange=()=>{document.hidden&&Ui&&!Ji.open&&Wo()};var mc=0;function xp(n){if(requestAnimationFrame(xp),!Ui||Ji.open){dc=n;return}let e=Kt((n-dc)/1e3,0,.25);dc=n;let t=$i.has("RIGHT")-$i.has("LEFT")+(ie.drag?0:ie.edge.x),i=$i.has("DOWN")-$i.has("UP")+(ie.drag?0:ie.edge.y);for(se.x+=t*e*680/se.u,se.y+=i*e*680/se.u,mc+=e*qs;mc>=.0666666;)Gu(oe,1/15),mc-=1/15;if(n-ip>145&&!Ms){let s=oe.fx.find(r=>r.life-r.left<.11&&Math.abs(r.x-se.x)<se.dx&&Math.abs(r.y-se.y)<se.dy&&oe.known[Nt(r)]===2);s&&(["boom","blast","fire"].includes(s.kind)?pi(90,.39,.11,!0):["bullet","shell","lob","missile","bite"].includes(s.kind)?pi(192,.1,.054,!0):["cash","heal"].includes(s.kind)||pi(650,.14,.014),ip=n)}n-np>180&&(Pt(),np=n),n-pu>4500&&(Ho(),pu=n),uu(oe,ie,n/1e3,e),oe.won!==null&&Oy()}Or();requestAnimationFrame(xp);})();
