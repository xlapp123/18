// ==================== NOVEL (美化重设计) ====================
// ── 完整分类数据（女频 + 男频，每类8-10个书名）──
const NOVEL_CATS_DATA = {
  // ════════ 女频 ════════
  nv_tianpan: {
    label:'甜宠', gender:'nv', emoji:'🍬',
    grad:'linear-gradient(145deg,#ffd6ea,#ff69b4)',
    theme:'现代都市甜宠爱情，男主宠妻无下限，超甜无虐，治愈系',
    free: true,
    titles:['被霸总宠上天的每一天','错嫁后我被宠成了宝','总裁只对我撒糖','甜心小萌妻偷心记','豪门娇宠日常','男神独宠小女友','你是我心尖上的宝','撒糖大王的心动日记','合约婚姻变真爱','影帝老公超黏人','总裁的心尖小甜妻','宠你没商量','霸道总裁温柔宠','你是我掌心的光','撞进你怀里就不走了','被迫结婚后我爱上了他','闪婚后男神宠我如命','豪门替嫁甜如蜜','贴心小棉袄嫁给了大佬','总裁你好凶啊','甜蜜的负担','傅先生今天认怂了吗','奉旨撒糖每一天','哄你是我的天职','你一笑我心就软了']
  },
  nv_nuelian: {
    label:'虐恋', gender:'nv', emoji:'🥀',
    grad:'linear-gradient(145deg,#d4a8c8,#8b1a5a)',
    theme:'虐心虐恋，悲剧或HE结局，情感纠葛深沉，充满误会与牺牲',
    titles:['你说爱我时我不信','再爱一次已是徒劳','那年的雪落在你身上','错爱十年不回头','我爱你但你不知道','用尽一生等你回头','此生长恨不相见','他的温柔只是误会','泪落成殇只因你','爱与恨的漫长告别','我以为你还会回来','后来的我们不再相遇','等你等到心已凉','深爱不如不爱','曾以为爱可以永恒','误会散尽已是陌路','心碎之后才懂珍惜','爱你是我最深的伤','错过一生只因一句话','离开后才知道爱有多深','所谓深情不过错付','你的离开我猝不及防','只愿来世不再相遇','深渊里的那点火光','泪水里开出的花']
  },
  nv_gufeng: {
    label:'古风', gender:'nv', emoji:'🏮',
    grad:'linear-gradient(145deg,#f0d8b8,#8b4513)',
    theme:'古代言情，才女与公子、将军或皇子之间的情感故事，古典意境',
    titles:['凤倾天下之绝宠王妃','将军为我卸甲归田','公子多情负了谁','皇后娘娘今日也在摸鱼','长安第一才女','当年那场烟雨','锦鲤小王妃闹朝堂','侯府嫡女不好惹','乱世中的小医女','穿成反派丞相的掌心娇','独宠王妃三千次','太子殿下请自重','将门虎女不好惹','古代第一女神医','凤栖梧桐枝','江南烟雨里的君','相思一夜情千里','皇家公主下嫁记','深宫里的小书痴','一曲琵琶诉相思','花落谁家春又来','玉簪记里的爱恨情仇','古代才女闯京城','侯府庶女的逆袭路','山河相伴又一春']
  },
  nv_chuanyue: {
    label:'穿越', gender:'nv', emoji:'✨',
    grad:'linear-gradient(145deg,#e8d0f8,#7040c0)',
    theme:'现代女性穿越古代，利用现代知识闯荡古代世界，逆袭人生',
    free: true,
    titles:['重生公主闯天下','穿成皇帝炮灰妹','我在大唐开奶茶店','现代法医穿古代','穿书后我成了最强辅助','重生之嫡女凤鸣','穿越之商女天下','我的男主是只猫','穿越后不想当皇后','带着超市穿越了','穿越成了首席医妃','我在古代开了家网红小吃店','穿越到了大宋当厨娘','带着手机穿古代','古代版农业大亨是我','穿越后被反派大佬追着跑','带着百货商场去种田','穿越古代当学霸','我靠短视频红遍古代','穿越后奇奇怪怪的日常','现代建筑师穿越盖房记','带着图书馆穿到古代','穿越做女帝也太累了','时空快递员是我','穿越后成了乞丐']
  },
  nv_minguo: {
    label:'民国', gender:'nv', emoji:'🕰️',
    grad:'linear-gradient(145deg,#d8c8a8,#5a3820)',
    theme:'民国背景，乱世儿女情长，军阀、革命、爱情交织，民国风情浓郁',
    titles:['民国第一刀客是女子','乱世玫瑰开在战火中','将军夫人今天又逃了','旧时月色照相思','烽火乱世倾城颜','民国大小姐不好惹','战地玫瑰绽放记','乱世中我们相爱过','她是民国第一名媛','长夜将至等你来','十里洋场的故事','乱世里我与你相依','民国女记者的传奇','往事如烟随风散','那年花开在烽火旁','上海滩的月光','旗袍女子闯天涯','民国女医生的爱恨情仇','乱世枭雄的软肋是我','十里长街等君归']
  },
  nv_niandai: {
    label:'年代', gender:'nv', emoji:'🌾',
    grad:'linear-gradient(145deg,#d8e8c8,#3a6820)',
    theme:'五六七八十年代故事，知青下乡、改革开放、年代奋斗，充满时代感',
    titles:['六零年代小福妻','知青岁月里的爱情','七零年代发家致富','下乡后嫁了村支书','八零年代小日子','年代文里的甜蜜创业','重生六零她是村花','知青下乡遇上了他','年代强婚路线','七零小岁月大幸福','八零下岗女工的逆袭','知青返城后的新生活','从六零到八零的幸福路','年代里的那个她','改革开放第一批富人','七十年代末的爱情','下乡那年的秘密','六零年代的温情','年代奋斗记','八零年代的小日子']
  },
  nv_zhongtian: {
    label:'种田', gender:'nv', emoji:'🌻',
    grad:'linear-gradient(145deg,#d0f0c8,#2a8030)',
    theme:'古代或现代种田致富，田园生活，小富即安，生活流慢节奏温馨故事',
    free: true,
    titles:['带着空间逃荒去','农门小村姑种田记','穿越后我开了个农场','逃荒路上的小日子','古代种田发家记','空间在手天下我有','田园小娘子的幸福生活','重生农女她很忙','庄园主的悠闲日子','现代人的古代田园梦','古代种地也能暴富','我带着仓库去种地','农家小厨娘走红了','田野里的小确幸','逃荒后开了个火锅店','重生后我在农村做大佬','乡村小日子美滋滋','农门嫡女的逆袭','山间田野好时光','古代农家乐经营记','空间种田好欢乐','田园牧歌好生活','农女当家富一方','草药地里藏宝贝','丰收年年是今日']
  },
  nv_xingji: {
    label:'星际', gender:'nv', emoji:'🚀',
    grad:'linear-gradient(145deg,#a8d8f8,#0a4080)',
    theme:'未来星际文明，星际言情，女主在高科技宇宙中的爱情与冒险',
    titles:['星际迷途找到你','宇宙最强战力是女友','星际时代的契约婚姻','她是星际第一猎手','跨越星系找到你','星际女帝的柔情','宇宙流浪的心归处','星际联盟里的小白兔','穿越星际遇见你','星际驯兽师恋爱记','宇宙最稀有的基因','星际流浪是为了你','机甲世界里的柔情','宇宙边境的玫瑰','星联盟里的孤独旅人','穿越宇宙为了与你相遇','星际时代甜甜的日常','宇宙最强我来了','星际传说之女帝归来','遥远星系的温暖故事']
  },
  nv_shoushi: {
    label:'兽世', gender:'nv', emoji:'🐾',
    grad:'linear-gradient(145deg,#f8e8c8,#c04000)',
    theme:'兽人文明，女主在原始兽世，与强大的兽人男主的爱情故事',
    titles:['穿越兽世被大佬宠着','兽世小甜妻不好惹','原始时代我很忙','兽人老公是头狼','穿到兽世后我躺平了','兽世求生每日打卡','大佬是只倔骨头','兽世王妃养成记','原始时代奋斗史','兽世里的现代萌主','兽世异类是我','被兽人宠上天的日子','原始丛林的小幸福','兽世吃货生存指南','与兽人的意外同居','穿到兽世当厨娘','兽人大佬轻轻宠','原始世界的烟火气','兽世里的美食家','被兽王宠上天']
  },
  nv_baihe: {
    label:'百合', gender:'nv', emoji:'🌺',
    grad:'linear-gradient(145deg,#fce8f0,#c040a0)',
    theme:'女女爱情（百合），两位女性之间细腻深情的感情故事',
    titles:['你是我心底的秘密','同桌的她总让我心跳','花开时节遇见你','姐妹间的距离','她的眼里只有星光','暗恋从那年春天开始','月光下的小告白','我们之间的小秘密','对面宿舍的她','你说喜欢我的时候','深夜的一场表白','等你转身我就告白','她是我的月光','初见时就沦陷了','当我第一次看见你','你笑起来像朵花','原来喜欢是这样的感觉','若即若离的我们','校园里那个女生','暗恋多年终于说出口']
  },
  nv_kuaichuan: {
    label:'快穿', gender:'nv', emoji:'⚡',
    grad:'linear-gradient(145deg,#e8d8f8,#5030a0)',
    theme:'系统任务快穿，女主穿越不同世界完成任务，各种身份与男主的反复相遇',
    titles:['快穿之反派大佬追妻记','系统让我去攻略男主','快穿之绝不BE','穿遍万界只为找你','我在快穿里躺平','系统：你的任务是撩男主','快穿之每世都是白月光','快穿打脸那些年','我的系统是只咸鱼','快穿之男主总想被我逆袭','快穿之每世都遇见你','攻略反派进行时','快穿小任务大甜蜜','系统助我走遍万界','快穿之绑定了个傲娇系统','每世相遇都认出你','快穿成了大佬的软肋','系统说你是我的宿敌','快穿日常美滋滋','穿越时空找到你']
  },
  nv_xuanyi: {
    label:'悬疑', gender:'nv', emoji:'🔍',
    grad:'linear-gradient(145deg,#d8d8f8,#2040a0)',
    theme:'悬疑推理女主，破案探险与爱情并行，烧脑情节',
    titles:['法医女侦探的爱情','迷雾中的真相拼图','谁是那个说谎的人','深夜的第十三封信','侦探事务所怪谈','旧楼里的秘密房间','案发现场有朵花','那个男人是嫌疑人','血色玫瑰谜案','凶手就在爱人中','心理侦探的双重身份','每一张照片背后的秘密','寻人事务所','沉默的目击者','谁藏在我身后','午夜前的告白','城市里的消失案件','七日谜案','偏执侦探爱上我','谎言里的真爱']
  },
  nv_kongbu: {
    label:'恐怖', gender:'nv', emoji:'👻',
    grad:'linear-gradient(145deg,#c8c8c8,#202020)',
    theme:'女主向恐怖灵异，鬼怪传说与爱情交织，惊悚又有温情',
    titles:['深夜公寓403','我的室友是一只鬼','鬼屋里的小房东','阴阳师爱上了我','入殓师的最后一夜','她看见了别人看不见的','凌晨三点的敲门声','我是人间摆渡人','诡异小镇逃生记','鬼新娘的幸福日常','和鬼同居的日子','灵异体质被鬼缠上了','深夜通灵师的爱情','老宅里的秘密','鬼差大人别太凶','阴司判官爱上我','每晚都有人敲门','鬼街温情故事','孟婆汤里的故事','我看见你了']
  },
  nv_gongdou: {
    label:'宫斗', gender:'nv', emoji:'👑',
    grad:'linear-gradient(145deg,#f8d888,#c08000)',
    theme:'古代宫廷争斗，后宫女人的生存与博弈，权谋与情感',
    titles:['宫斗从不认怂开始','后宫佳丽三千人','皇后娘娘不想争宠','翻身农女变皇后','宫斗失败后我躺平了','深宫锁住谁的心','我在后宫当咸鱼','宠冠六宫只因她','深宫里的小透明','皇上今日又发糖','后宫摸鱼日记','贤妃娘娘不争宠','深宫里的算计与真情','宫斗冠军是我','德妃娘娘的日常','后宫最强摸鱼人','皇后职场升级记','我靠躺平赢得宫斗','宠冠后宫只因懒','深宫岁月如流水']
  },
  // ════════ 男频 ════════
  nan_xuanhuan: {
    label:'玄幻', gender:'nan', emoji:'⚔️',
    grad:'linear-gradient(145deg,#a8d8f8,#0040a0)',
    theme:'玄幻修炼，男主从弱小到强大，踏破苍穹，成就巅峰，热血爽文',
    titles:['从一介书生到万古神王','我以剑道证长生','混沌剑帝','天才废材的逆袭之路','我的师父是大反派','签到成为最强仙人','万古第一杀神','从平凡开始修炼','绝世武神','逆天改命从今日起','斩苍穹','大道独尊','我在玄幻世界签到','无极剑圣传','踏天无门','凌云至尊','废材也有一天会发光','万道神皇','吾道长青','神级传承降临','洪荒开局','大帝归来','从头开始崛起','绝代天骄','苍穹霸主','主角系统开局','万界之主','从炼体开始修炼','力压诸天','我凭剑无敌']
  },
  nan_xiuxian: {
    label:'修仙', gender:'nan', emoji:'🗡️',
    grad:'linear-gradient(145deg,#c8e8c8,#108020)',
    theme:'修仙问道，以仙道成就长生，宗门争斗，飞升成仙，东方玄学',
    free: true,
    titles:['我在修仙界当掌门','废材弟子的修仙路','宗门里的第一咸鱼','渡劫失败后我重生了','修仙不如种灵田','我的坐骑是条龙','从筑基期开始无敌','仙路争锋','修仙大佬当然要躺平','天道总想让我成魔','仙道无情我有情','炼药师的修仙日常','我在仙界当账房先生','筑基期的日常生活','散修的逆袭之路','入道仙界第一步','无根之木竟成仙','结丹失败后我躺平了','仙界最强打杂弟子','仙途漫漫我来了','随缘修仙路','师叔大人请收我','修仙界的咸鱼日常','望气修仙','仙界扫地僧原来是我']
  },
  nan_dushi: {
    label:'都市', gender:'nan', emoji:'🏙️',
    grad:'linear-gradient(145deg,#c8d8e8,#1040a0)',
    theme:'现代都市男频，商战、逆袭、系统、神豪，男主从草根到巅峰',
    titles:['重生之商业帝国','都市最强医仙','神豪从白手起家开始','我有亿点点厉害','商界战神归来','从底层到商界巅峰','都市全能强者','重生后我变成了首富','隐世高手下山了','神医出山医天下','都市最强龙王','我的兵王女友','隐形富豪的低调生活','商战无敌','都市最强赘婿','从快递员到商业大亨','都市一品神医','纨绔少爷的真实身份','超级系统助我逆袭','从今日起我是首富','商界丛林法则','豪门逆子的翻身仗','都市隐龙','财富密码从今天开始','商业帝国崛起记']
  },
  nan_zhongsheng: {
    label:'重生', gender:'nan', emoji:'🔄',
    grad:'linear-gradient(145deg,#f8e8c8,#a04000)',
    theme:'男主重生后利用先知优势逆袭人生，复仇或完成遗憾',
    titles:['重生之最强人生','重生后我把前妻宠上天','重生归来虐渣记','重生八零年代','我重生在了高考前夕','重生后疯狂赚钱','重生之神话人生','一朝重生变首富','重生后把渣男踩在脚下','重生之父凭子贵','重生之后绑定了辅助系统','重生复仇从第一步开始','重生改命之路','重生前世败光所有','重生后开挂的日子','带着记忆重新开始','重生后我不再善良','重生做到人生赢家','先知优势助我逆袭','重生豪门弃子的翻身']
  },
  nan_moshi: {
    label:'末世', gender:'nan', emoji:'☣️',
    grad:'linear-gradient(145deg,#c8a8a8,#6a0000)',
    theme:'末日丧尸或灾难世界，男主凭借系统或能力在末世中生存崛起',
    titles:['末世里我有无限物资','丧尸横行后我成神了','末世囤货狂魔','异能觉醒第一天','末日基地的强势建造者','在末世里种地','末世大佬她只想躺平','系统让我在末世称王','末世进化之路','丧尸围城我无敌','末世避难所是我造的','末世里的美食家','丧尸世界的另类生存','灾后重建我最强','末世进化论','末世孤狼的生存之道','异能觉醒打BOSS','丧尸世界还能种田','末世物资大亨','灾难后的新世界']
  },
  nan_lishi: {
    label:'历史', gender:'nan', emoji:'📜',
    grad:'linear-gradient(145deg,#d8c8a8,#5a3010)',
    theme:'中国历史背景，改变历史进程，穿越或重生进入古代，建功立业',
    titles:['大明第一首辅','我在大唐当节度使','穿越宋朝当武将','重生汉末称雄','三国之我要当皇帝','大秦我来了','我在明末当枭雄','穿越成了皇帝的师父','回到汉朝去种田','大明锦衣卫的日常','我在汉末当诸侯','三国军师养成记','大唐盛世我来助力','穿越成了太监也无妨','秦汉之际的谋士','大明朝的工业革命','宋朝第一发明家','三国割据我站队','历史课老师穿越了','汉末争霸之我是刘备']
  },
  nan_xuanyi: {
    label:'悬疑', gender:'nan', emoji:'🕵️',
    grad:'linear-gradient(145deg,#d0d0e8,#303080)',
    theme:'男频悬疑推理，男主破案或身陷阴谋，烧脑惊险，黑暗现实',
    titles:['深夜档案局','我是一名资深侦探','谜案迷城','代号：猎手','阴谋背后的真相','刑警队长的疑案','他躲在暗处审视我','黑市追踪者','第十七号密室','深度潜伏','卧底特工的秘密生活','黑暗中的侦探','谍影重重之我是间谍','深渊卧底','零点追凶行动','罪案里的心理学家','网络追凶','案中案迷题','我在暗处观察你','双面侦探的双重人生']
  },
  nan_xingji: {
    label:'星际', gender:'nan', emoji:'🌌',
    grad:'linear-gradient(145deg,#a0b8e8,#001840)',
    theme:'硬科幻星际，星际战争，宇宙帝国，男主凭借智慧或战力征战宇宙',
    titles:['星际战争第一将领','宇宙联邦的崛起','星际帝国建立者','我在宇宙当傭兵','跨越星际的征战','星际神豪养成记','驾驶机甲称霸宇宙','星际第一驾驶员','宇宙边疆守护者','星际时代的传奇','星际最强机甲师','宇宙孤狼的觉醒','星联邦第一战将','星际时代我为王','跨越光年的征途','宇宙机甲对决','驾驭机甲战苍穹','星际探险家的传说','宇宙联邦第一战队','星际纪元的传奇']
  },
  nan_youxi: {
    label:'游戏', gender:'nan', emoji:'🎮',
    grad:'linear-gradient(145deg,#a8f0d8,#008060)',
    theme:'游戏竞技或游戏穿越，男主在虚拟世界中成就最强，热血竞技',
    free: true,
    titles:['电竞大神的荣耀之路','游戏里我是最强玩家','穿越进了游戏世界','职业电竞选手逆袭','网游之传说归来','在游戏里开挂的日子','最强电竞战队','我是网游第一大佬','虚拟世界的真实传说','电竞少年的热血青春','网游神级操作','电竞封神路','我在游戏里称王','全服第一有我一席','职业选手养成记','游戏里最强的男人','虚拟现实里的真实人生','网游世界崛起','从小白到全服第一','职业联赛最强路']
  },
  nan_kehuan: {
    label:'科幻', gender:'nan', emoji:'🤖',
    grad:'linear-gradient(145deg,#b8e8f8,#006080)',
    theme:'科幻男主，AI、机甲、超能力、未来科技，男主凭技术或能力改变世界',
    titles:['我有一个完美AI','超能力觉醒第一天','机甲驾驶员的日常','从今天开始造机器人','未来科技先知','穿越到了高科技世界','赛博朋克生存指南','基因改造后我无敌了','量子计算机里的秘密','科技帝国从零建起','AI觉醒后爱上了我','赛博朋克都市传说','超级天才的科技帝国','从程序员到科技大佬','未来战士觉醒','基因强化后无人能敌','量子纠缠的秘密','人工智能研究员的崛起','科技天才改变世界','纳米机甲战士']
  },
  nan_wuxia: {
    label:'武侠', gender:'nan', emoji:'🥷',
    grad:'linear-gradient(145deg,#e8d8b8,#604010)',
    theme:'江湖武侠，门派纷争，武学修炼，快意恩仇，行侠仗义',
    titles:['江湖第一剑客','从少林寺开始无敌','我在江湖当大侠','武林盟主是怎样炼成的','侠客行天下','快意恩仇走江湖','少年江湖路','我的师父是扫地僧','武侠世界当咸鱼','血洗江湖只为你','侠骨柔情走天涯','剑指天下唯我独尊','江湖逍遥录','武道巅峰','行走于刀尖的侠客','剑仙下山来','我在武林混日子','一剑斩尽天下不平','游侠传说','江湖有我一席之地']
  },
  nan_naodong: {
    label:'都市脑洞', gender:'nan', emoji:'🧠',
    grad:'linear-gradient(145deg,#e8c8f8,#6000a0)',
    theme:'都市脑洞奇幻，神奇设定与现实融合，充满想象力的搞笑或热血故事',
    free: true,
    titles:['我能看见评论区','全员NPC只有我是真人','开局绑定了一只锦鲤','我的外卖配送到异世界','群里全是大佬','我的微信连到了神明','直播开始，我扮演反派','我成了城市里的精灵','万界传说从签到开始','我能预见明天的新闻','微信里突然有了神仙联系人','系统给我的开局是个锦鲤','我直播吃饭结果惊动了鬼神','外卖骑手的奇异日常','我的微博粉丝都是怪物','从今天起我的脑洞变现实','当小说主角遇见现实世界','我是城市里唯一觉醒的人','脑洞大开的奇妙人生','意外获得全知系统']
  },
  nan_xiuyi: {
    label:'修真', gender:'nan', emoji:'☯️',
    grad:'linear-gradient(145deg,#d8f0e8,#006040)',
    theme:'现代修真，隐世宗门在都市中，男主从普通人成长为修真强者',
    titles:['现代修真大佬下山了','隐世宗门在都市','我有仙家传承','修真界的现代传人','从都市修炼到飞升','城市里的修真宗师','现代仙人的日常','修真系统被我激活','都市里的太古强者','从零修炼成仙','都市里的气运修真者','天师下山斩妖记','我在城市修炼问道','隐门弟子的都市生活','城市里的隐士高人','现代都市里修仙','上班族修真日记','隐世宗门开出租了','修真世家的现代传人','从打工仔到修真宗师']
  },
  // 通用特色
  nv_xitong: {
    label:'系统文', gender:'nv', emoji:'📱',
    grad:'linear-gradient(145deg,#e0e8ff,#4060d0)',
    theme:'女主绑定系统，完成各种任务，系统辅助逆袭人生',
    titles:['系统让我去当网红','绑定系统后我飞升了','我有一本预言书','系统：你的任务是发财','绑定了一只作死系统','系统给了我无限外挂','任务完成后的小奖励','系统说我是天选之人','从今天开始完成任务','绑定系统后躺赚日常','超级系统助我开挂','宿主你的任务很奇怪','系统给的礼物太香了','绑定倒霉系统后我发财了','系统偏爱让我演反派','宿主请认真完成任务','绑定了个神奇系统','系统给了我十条命','每日签到赢奖励','系统任务里的爱情']
  },
  nv_jingji: {
    label:'竞技', gender:'nv', emoji:'🏆',
    grad:'linear-gradient(145deg,#ffe8c8,#c06000)',
    theme:'女主在竞技领域（电竞、体育、棋艺等）逆袭成为顶尖高手',
    titles:['电竞少女的荣耀时代','女孩也能打职业','棋盘上的她无人能敌','泳池里的金色传说','赛场上的绝代芳华','女选手的逆袭之路','我在电竞圈当大佬','羽球少女闯职业','竞技场上她最强','电竞美少女的日常','女篮传奇的崛起','赛场之上我最耀眼','网球场的新星','职业竞技路我来了','赛道之上无人与争','剑道女王诞生记','围棋天才是她','职业选手的光荣时刻','赛场逆袭记','她用实力证明一切']
  },
};

// 当前激活的状态
let novelState = {
  gender: 'shelf',   // 'shelf' | 'nv' | 'nan'
  subcat: null,      // key in NOVEL_CATS_DATA
  shuffleSeeds: {}   // 各分类的随机种子
};

// 工具：根据 seed 伪随机打乱数组
function seededShuffle(arr, seed) {
  const a = [...arr];
  let s = seed;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    const j = Math.abs(s) % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getCatSeed(catKey) {
  if (!novelState.shuffleSeeds[catKey]) {
    novelState.shuffleSeeds[catKey] = Math.floor(Math.random() * 0xffffff) + 1;
  }
  return novelState.shuffleSeeds[catKey];
}

function refreshNovelList() {
  // 重新生成所有分类的种子
  Object.keys(NOVEL_CATS_DATA).forEach(k => {
    novelState.shuffleSeeds[k] = Math.floor(Math.random() * 0xffffff) + 1;
  });
  renderNovel();
}

function switchNovelGender(gender) {
  novelState.gender = gender;
  // 默认选中该性别第一个子分类
  if (gender !== 'shelf' && gender !== 'free' && gender !== 'vip' && gender !== 'rank') {
    const firstCat = Object.keys(NOVEL_CATS_DATA).find(k => NOVEL_CATS_DATA[k].gender === gender);
    novelState.subcat = firstCat || null;
  } else {
    novelState.subcat = null;
  }
  document.querySelectorAll('.novel-cat-item').forEach(e => e.classList.remove('active'));
  const idMap = { shelf: 'ncat-shelf', nv: 'ncat-nv', nan: 'ncat-nan', free: 'ncat-free', vip: 'ncat-vip', rank: 'ncat-rank' };
  const btn = document.getElementById(idMap[gender] || ('ncat-' + gender));
  if (btn) btn.classList.add('active');
  renderNovel();
}

function switchNovelSubcat(catKey) {
  novelState.subcat = catKey;
  document.querySelectorAll('.novel-subcat-item').forEach(e => e.classList.remove('active'));
  const btn = document.getElementById('nsub-' + catKey);
  if (btn) btn.classList.add('active');
  renderNovelCatContent();
}

// ── 主页文风快速选择栏 ──
let globalWritingStyle = localStorage.getItem('globalWritingStyle') || 'warm';

function renderGlobalStyleBar() {
  const container = document.getElementById('global-style-chips');
  if (!container) return;
  container.innerHTML = Object.entries(NOVEL_WRITING_STYLES).map(([key, s]) => {
    const isActive = key === globalWritingStyle;
    return `<span onclick="setGlobalWritingStyle('${key}')" style="
      display:inline-flex;align-items:center;gap:3px;
      padding:4px 10px;border-radius:20px;font-size:11px;cursor:pointer;
      font-weight:${isActive ? '700' : '500'};
      background:${isActive ? '#10b981' : '#f0f0f0'};
      color:${isActive ? '#fff' : '#555'};
      border:1.5px solid ${isActive ? '#10b981' : 'transparent'};
      transition:all 0.15s;white-space:nowrap;
    ">${s.label}</span>`;
  }).join('');
}

function setGlobalWritingStyle(key) {
  globalWritingStyle = key;
  localStorage.setItem('globalWritingStyle', key);
  renderGlobalStyleBar();
  // Also apply to currently open novel if any
  if (S.currentNovelId) {
    const n = S.novels.find(v => v.id === S.currentNovelId);
    if (n) { n.writingStyle = key; saveNovels(S.novels); }
  }
  const s = NOVEL_WRITING_STYLES[key];
  const toast = document.createElement('div');
  toast.textContent = `已切换为：${s.label}`;
  toast.style.cssText = 'position:fixed;bottom:90px;left:50%;transform:translateX(-50%);background:#10b981;color:#fff;padding:6px 16px;border-radius:20px;font-size:12px;z-index:9999;pointer-events:none;font-family:var(--font);';
  document.getElementById('phone-inner').appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}

function renderNovel() {
  const section = document.getElementById('novel-shelf-section');
  const catContentArea = document.getElementById('novel-cat-content-area');
  const subcatBar = document.getElementById('novel-subcat-bar');
  const bannerArea = document.getElementById('novel-banner-area');
  const myShelfArea = document.getElementById('novel-myshelf-area');

  // 公告栏
  if (bannerArea) bannerArea.innerHTML = `
    <div class="novel-banner">
      
      <span class="novel-banner-text">点击任意书名即可进入AI创作模式，角色与故事设定由AI生成！</span>
      <span class="novel-banner-close" onclick="this.parentElement.style.display='none'">✕</span>
    </div>`;

  const isShelf = novelState.gender === 'shelf';
  const isFree = novelState.gender === 'free';
  const isVip = novelState.gender === 'vip';
  const isRank = novelState.gender === 'rank';
  const isSpecialZone = isFree || isVip || isRank;

  if (subcatBar) subcatBar.style.display = (isShelf || isSpecialZone) ? 'none' : 'block';
  if (myShelfArea) myShelfArea.style.display = isSpecialZone ? 'none' : 'block';

  if (isSpecialZone) {
    if (section) section.innerHTML = '';
    renderSpecialZone(catContentArea, isFree, isVip, isRank);
    return;
  }

  if (!isShelf) {
    // 渲染子分类导航栏
    const gender = novelState.gender;
    const cats = Object.entries(NOVEL_CATS_DATA).filter(([k,v]) => v.gender === gender);
    if (!novelState.subcat || NOVEL_CATS_DATA[novelState.subcat]?.gender !== gender) {
      novelState.subcat = cats[0]?.[0] || null;
    }
    if (subcatBar) {
      subcatBar.innerHTML = cats.map(([k,v]) =>
        `<span id="nsub-${k}" class="novel-subcat-item${k === novelState.subcat ? ' active' : ''}"
          onclick="switchNovelSubcat('${k}')"
          style="display:inline-block;padding:0 11px;font-size:12px;cursor:pointer;color:${k===novelState.subcat?'#10b981':'#555'};font-weight:${k===novelState.subcat?'700':'400'};border-bottom:2px solid ${k===novelState.subcat?'#10b981':'transparent'};line-height:35px;">
          ${v.emoji} ${v.label}
        </span>`
      ).join('');
    }
    renderNovelCatContent();
    if (section) section.innerHTML = '';
  } else {
    // 书架模式 - 清空分类内容
    if (catContentArea) catContentArea.innerHTML = '';
    renderMyShelf(section);
  }

  // 无论哪种模式，书架下方始终显示我的小说
  if (!isShelf && section) renderMyShelf(section);

  // Always render global style bar when myshelf area is visible
  if (!isSpecialZone) renderGlobalStyleBar();
}

function renderSpecialZone(area, isFree, isVip, isRank) {
  if (!area) return;
  // Gather books for the zone
  let allCats = Object.entries(NOVEL_CATS_DATA);
  let books = [];
  
  if (isRank) {
    // 排行榜: top picks from all categories with rank numbers
    // Use seeded shuffle per category, pick 2 from each
    allCats.forEach(([k, cat]) => {
      const seed = getCatSeed(k + '_rank');
      const shuffled = seededShuffle(cat.titles, seed);
      shuffled.slice(0, 2).forEach(t => books.push({ title: t, cat: cat, catKey: k }));
    });
    // shuffle overall
    books = seededShuffle(books, getCatSeed('rank_overall'));
    books = books.slice(0, 30);

    const keys = books.map(b => _regNovelClick(b.title, b.cat.label, b.cat.grad, b.cat.emoji, b.catKey));
    area.innerHTML = `
      <div class="novel-section-title" style="margin-top:4px;">
        <span class="novel-section-title-left">热门排行榜</span>
        <span class="novel-section-more" onclick="refreshNovelList()">换一换</span>
      </div>
      ${books.slice(0,10).map((b,i) => `
        <div onclick="_openNovelByKey('${keys[i]}')" style="display:flex;align-items:center;gap:10px;padding:10px 12px;background:#fff;border-radius:10px;margin-bottom:6px;cursor:pointer;border:1px solid #f0f0f0;">
          <span style="font-size:18px;font-weight:900;color:${i<3?'#ef4444':i<6?'#f59e0b':'#10b981'};min-width:24px;text-align:center;">${i+1}</span>
          <div style="width:36px;height:46px;border-radius:6px;background:${b.cat.grad};flex-shrink:0;border-radius:6px;"></div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:13px;font-weight:700;color:#2c1810;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(b.title)}</div>
            <div style="font-size:11px;color:#10b981;margin-top:2px;">${b.cat.label} · ${i<3?'神作推荐':i<10?'热门连载':'人气上升'}</div>
          </div>
          <span style="font-size:11px;color:#aaa;">${(Math.floor(Math.random()*900)+100)}万</span>
        </div>`).join('')}
      <div class="novel-section-title" style="margin-top:12px;">
        <span class="novel-section-title-left">新书飙升榜</span>
      </div>
      ${books.slice(10,20).map((b,i) => `
        <div onclick="_openNovelByKey('${keys[i+10]}')" style="display:flex;align-items:center;gap:10px;padding:9px 12px;background:#fff;border-radius:10px;margin-bottom:5px;cursor:pointer;border:1px solid #f0f0f0;">
          <span style="font-size:14px;font-weight:800;color:#f59e0b;min-width:24px;text-align:center;">↑${i+1}</span>
          <div style="flex:1;min-width:0;">
            <div style="font-size:13px;font-weight:700;color:#2c1810;">${escHtml(b.title)}</div>
            <div style="font-size:10px;color:#aaa;">${b.cat.label}</div>
          </div>
          <div style="background:#fff0e8;color:#f59e0b;font-size:10px;padding:2px 7px;border-radius:8px;font-weight:600;">新书</div>
        </div>`).join('')}
      <div style="height:80px;"></div>`;
    return;
  }

  if (isFree) {
    const freeCats = allCats.filter(([k, c]) => c.free);
    freeCats.forEach(([k, cat]) => {
      const seed = getCatSeed(k + '_free');
      const shuffled = seededShuffle(cat.titles, seed);
      shuffled.slice(0, 4).forEach(t => books.push({ title: t, cat, catKey: k }));
    });
    // also add some from any category
    allCats.filter(([k,c]) => !c.free).forEach(([k, cat]) => {
      const seed = getCatSeed(k + '_free2');
      const shuffled = seededShuffle(cat.titles, seed);
      shuffled.slice(0, 1).forEach(t => books.push({ title: t, cat, catKey: k }));
    });
    books = seededShuffle(books, getCatSeed('free_zone'));

    const keys = books.map(b => _regNovelClick(b.title, b.cat.label, b.cat.grad, b.cat.emoji, b.catKey));
    area.innerHTML = `
      <div style="background:linear-gradient(135deg,#d1fae5,#a7f3d0);border-radius:12px;padding:12px 14px;margin-bottom:10px;display:flex;align-items:center;gap:10px;">
        <span style="font-size:28px;">🆓</span>
        <div><div style="font-size:14px;font-weight:800;color:#065f46;">免费阅读区</div><div style="font-size:11px;color:#047857;">以下所有小说完全免费，AI生成内容无限量</div></div>
      </div>
      <div class="novel-section-title">
        <span class="novel-section-title-left">今日免费推荐</span>
        <span class="novel-section-more" onclick="refreshNovelList()">换一批</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 2px;">
        ${books.slice(0, 12).map((b,i) => `
          <div onclick="_openNovelByKey('${keys[i]}')" style="background:#fff;border-radius:10px;overflow:hidden;cursor:pointer;border:1px solid #e8f8f0;">
            <div style="height:60px;background:${b.cat.grad};position:relative;">
              <div style="position:absolute;top:4px;left:4px;background:#10b981;color:#fff;font-size:9px;padding:1px 5px;border-radius:6px;font-weight:700;">免费</div>
            </div>
            <div style="padding:7px 8px;">
              <div style="font-size:11px;font-weight:700;color:#1a3a38;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(b.title)}</div>
              <div style="font-size:10px;color:#10b981;margin-top:2px;">${b.cat.label}</div>
            </div>
          </div>`).join('')}
      </div>
      <div class="novel-section-title" style="margin-top:12px;">
        <span class="novel-section-title-left">免费完结好书</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        ${books.slice(12, 20).map((b,i) => `
          <div onclick="_openNovelByKey('${keys[i+12]}')" style="display:flex;align-items:center;gap:10px;padding:9px 12px;background:#fff;border-radius:10px;cursor:pointer;border:1px solid #e8f8f0;">
            <div style="width:38px;height:48px;border-radius:6px;background:${b.cat.grad};flex-shrink:0;"></div>
            <div style="flex:1;">
              <div style="font-size:12px;font-weight:700;color:#2c1810;">${escHtml(b.title)}</div>
              <div style="font-size:10px;color:#aaa;margin-top:2px;">${b.cat.label} · 完结 · 免费</div>
            </div>
            <div style="background:#e8f8f0;color:#10b981;font-size:9px;padding:2px 7px;border-radius:8px;font-weight:700;">完结</div>
          </div>`).join('')}
      </div>
      <div style="height:80px;"></div>`;
    return;
  }

  // VIP区
  allCats.forEach(([k, cat]) => {
    const seed = getCatSeed(k + '_vip');
    const shuffled = seededShuffle(cat.titles, seed);
    shuffled.slice(0, 2).forEach(t => books.push({ title: t, cat, catKey: k }));
  });
  books = seededShuffle(books, getCatSeed('vip_zone'));

  const keys = books.map(b => _regNovelClick(b.title, b.cat.label, b.cat.grad, b.cat.emoji, b.catKey));
  area.innerHTML = `
    <div style="background:linear-gradient(135deg,#fef3c7,#fde68a);border-radius:12px;padding:12px 14px;margin-bottom:10px;display:flex;align-items:center;gap:10px;">
      <span style="font-size:28px;"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#f59e0b" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span>
      <div><div style="font-size:14px;font-weight:800;color:#78350f;">会员专属区</div><div style="font-size:11px;color:#92400e;">开通会员，解锁全部高质量AI创作内容</div></div>
    </div>
    <div class="novel-section-title">
      <span class="novel-section-title-left">会员精选推荐</span>
      <span class="novel-section-more" onclick="refreshNovelList()">换一换</span>
    </div>
    <div class="novel-vip-scroll" style="gap:10px;">
      ${books.slice(0, 6).map((b, i) => `
        <div onclick="_openNovelByKey('${keys[i]}')" style="flex-shrink:0;width:86px;cursor:pointer;">
          <div style="width:86px;height:110px;border-radius:8px;background:${b.cat.grad};position:relative;box-shadow:0 4px 12px rgba(0,0,0,0.15);">
            <div style="position:absolute;top:5px;right:5px;background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;font-size:8px;padding:2px 5px;border-radius:6px;font-weight:700;">VIP</div>
          </div>
          <div style="font-size:11px;font-weight:700;color:#2c1810;margin-top:5px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(b.title)}</div>
          <div style="font-size:10px;color:#f59e0b;text-align:center;">${b.cat.label}</div>
        </div>`).join('')}
    </div>
    <div class="novel-section-title" style="margin-top:12px;">
      <span class="novel-section-title-left">会员月票榜</span>
    </div>
    ${books.slice(6, 16).map((b,i) => `
      <div onclick="_openNovelByKey('${keys[i+6]}')" style="display:flex;align-items:center;gap:10px;padding:9px 12px;background:#fff;border-radius:10px;margin-bottom:5px;cursor:pointer;border:1px solid #fef3c7;">
        <span style="font-size:14px;font-weight:900;color:${i<3?'#ef4444':'#f59e0b'};min-width:22px;text-align:center;">${i+1}</span>
        <div style="width:34px;height:44px;border-radius:6px;background:${b.cat.grad};flex-shrink:0;"></div>
        <div style="flex:1;min-width:0;">
          <div style="font-size:12px;font-weight:700;color:#2c1810;">${escHtml(b.title)}</div>
          <div style="font-size:10px;color:#aaa;margin-top:2px;">${b.cat.label} · 月票 ${(Math.floor(Math.random()*9000)+1000).toLocaleString()}</div>
        </div>
        <div style="background:linear-gradient(135deg,#fef3c7,#fbbf24);color:#78350f;font-size:9px;padding:2px 6px;border-radius:6px;font-weight:700;">VIP</div>
      </div>`).join('')}
    <div class="novel-section-title" style="margin-top:12px;">
      <span class="novel-section-title-left">🆕 会员新书推荐</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 2px;">
      ${books.slice(16, 24).map((b,i) => `
        <div onclick="_openNovelByKey('${keys[i+16]}')" style="background:#fff;border-radius:10px;overflow:hidden;cursor:pointer;border:1px solid #fef3c7;">
          <div style="height:56px;background:${b.cat.grad};position:relative;">
            <div style="position:absolute;top:4px;right:4px;background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;font-size:8px;padding:1px 4px;border-radius:5px;font-weight:700;">新</div>
          </div>
          <div style="padding:6px 8px;">
            <div style="font-size:11px;font-weight:700;color:#1a3a38;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(b.title)}</div>
            <div style="font-size:10px;color:#f59e0b;margin-top:1px;">${b.cat.label}</div>
          </div>
        </div>`).join('')}
    </div>
    <div style="height:80px;"></div>`;
}

// ── 书城点击查找表（避免innerHTML onclick中引号嵌套问题）──
const _novelClickMap = {};
let _novelClickIdx = 0;

function _regNovelClick(title, meta, grad, emoji, catKey) {
  const key = 'nc' + (_novelClickIdx++);
  _novelClickMap[key] = { title, meta, grad, emoji, catKey };
  return key;
}

function _openNovelByKey(key) {
  const d = _novelClickMap[key];
  if (d) openRecommendedNovel(d.title, d.meta, d.grad, d.emoji, d.catKey);
}

function renderNovelCatContent() {
  const area = document.getElementById('novel-cat-content-area');
  if (!area || !novelState.subcat) return;
  const cat = NOVEL_CATS_DATA[novelState.subcat];
  if (!cat) return;

  const seed = getCatSeed(novelState.subcat);
  const shuffledTitles = seededShuffle(cat.titles, seed);

  // VIP精品（前6本 横向滚动）
  const vipBooks = shuffledTitles.slice(0, 6).map((t, i) => ({
    title: t,
    emoji: cat.emoji,
    grad: cat.grad,
    badge: i < 2 ? '完结' : i < 4 ? '连载中' : 'VIP新书',
    isVip: i >= 2
  }));

  const hotTitles  = shuffledTitles.slice(6, 14);
  const freeTitles = shuffledTitles.slice(14, 20);
  // 排行榜：从剩余未使用标题中取前10，确保不重复
  const usedSet = new Set(shuffledTitles.slice(0, 20).map(t => t));
  const rankPool = seededShuffle(cat.titles, getCatSeed(novelState.subcat + '_rank2')).filter(t => !usedSet.has(t));
  // 如果剩余不够10条，从shuffled末尾补充（避免空白）
  const rankTitles = rankPool.length >= 10
    ? rankPool.slice(0, 10)
    : [...rankPool, ...shuffledTitles.slice(20)].slice(0, 10);

  const vipKeys  = vipBooks.map(b => _regNovelClick(b.title, cat.label, cat.grad, cat.emoji, novelState.subcat));
  const hotKeys  = hotTitles.map(t => _regNovelClick(t, cat.label, cat.grad, cat.emoji, novelState.subcat));
  const freeKeys = freeTitles.map(t => _regNovelClick(t, cat.label, cat.grad, cat.emoji, novelState.subcat));
  const rankKeys = rankTitles.map(t => _regNovelClick(t, cat.label, cat.grad, cat.emoji, novelState.subcat));

  area.innerHTML = `
    <!-- VIP精品横滑 -->
    <div class="novel-section-title" style="margin-top:4px;">
      <span class="novel-section-title-left">${cat.label} · VIP精品</span>
      <span class="novel-section-more" onclick="refreshNovelList()">换一换</span>
    </div>
    <div class="novel-vip-scroll">
      ${vipBooks.map((b, i) => `
        <div class="novel-vip-card" onclick="_openNovelByKey('${vipKeys[i]}')" style="cursor:pointer;">
          <div class="novel-vip-cover" style="background:${b.grad}">
            <div class="novel-vip-badge" style="background:${i<2?'#10b981':i<4?'#3b82f6':'#f59e0b'}">${b.badge}</div>
          </div>
          <div class="novel-vip-title">${escHtml(b.title)}</div>
        </div>`).join('')}
    </div>

    <!-- 热门推荐 -->
    <div class="novel-section-title" style="margin-top:8px;">
      <span class="novel-section-title-left">热门推荐</span>
      <span class="novel-section-more" onclick="refreshNovelList()">换一批</span>
    </div>
    <div class="novel-recommend-grid">
      ${hotTitles.map((t, i) => `
        <div class="novel-recommend-item" onclick="_openNovelByKey('${hotKeys[i]}')" style="cursor:pointer;">
          <span class="novel-recommend-num">${i + 1}</span>
          ${escHtml(t)}
          ${i < 3 ? '<span style="font-size:9px;color:#ef4444;margin-left:3px;"></span>' : ''}
        </div>`).join('')}
    </div>

    <!-- 免费好书 -->
    <div class="novel-section-title" style="margin-top:8px;">
      <span class="novel-section-title-left">免费好书</span>
      <span style="font-size:11px;color:#10b981;background:#e8f8f0;padding:2px 8px;border-radius:8px;font-weight:600;">全部免费</span>
    </div>
    <div style="display:flex;flex-direction:column;gap:5px;">
      ${freeTitles.map((t, i) => `
        <div onclick="_openNovelByKey('${freeKeys[i]}')" style="display:flex;align-items:center;gap:10px;padding:8px 10px;background:#fff;border-radius:8px;cursor:pointer;border:1px solid #e8f8f0;">
          <div style="width:32px;height:40px;border-radius:5px;background:${cat.grad};flex-shrink:0;"></div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:12px;font-weight:600;color:#2c1810;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(t)}</div>
            <div style="font-size:10px;color:#aaa;margin-top:1px;">${cat.label} · AI智能生成</div>
          </div>
          <div style="background:#e8f8f0;color:#10b981;font-size:9px;padding:2px 6px;border-radius:6px;font-weight:700;flex-shrink:0;">免费</div>
        </div>`).join('')}
    </div>

    <!-- 本类排行榜 -->
    <div class="novel-section-title" style="margin-top:8px;">
      <span class="novel-section-title-left">${cat.label}排行 TOP10</span>
    </div>
    ${rankTitles.map((t, i) => `
      <div onclick="_openNovelByKey('${rankKeys[i]}')" style="display:flex;align-items:center;gap:8px;padding:7px 10px;background:#fff;border-radius:8px;margin-bottom:4px;cursor:pointer;border:1px solid #f0f0f0;">
        <span style="font-size:13px;font-weight:900;color:${i<3?'#ef4444':i<6?'#f59e0b':'#aaa'};min-width:20px;text-align:center;">${i+1}</span>
        <span style="font-size:12px;color:#2c1810;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(t)}</span>
        <span style="font-size:10px;color:#aaa;">${(((i+1)*37+seed)%900+100)}万</span>
      </div>`).join('')}

    <div style="height:8px;"></div>`;
}

function renderMyShelf(section) {
  if (!section) return;
  const gradients = [
    'linear-gradient(145deg,#e8c89a,#8b4513)',
    'linear-gradient(145deg,#c9a8e8,#6b2aa0)',
    'linear-gradient(145deg,#a8d8e8,#1a6b8b)',
    'linear-gradient(145deg,#a8e8b8,#1a7b3a)',
    'linear-gradient(145deg,#e8a8a8,#8b1a1a)',
    'linear-gradient(145deg,#e8d8a8,#7b5a10)',
  ];
  if (S.novels.length === 0) {
    section.innerHTML = `<div style="padding:40px 20px;text-align:center;">
      <div style="font-size:48px;margin-bottom:12px;opacity:.5;"><svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg></div>
      <div style="font-size:14px;font-weight:700;color:#333;margin-bottom:6px;">还没有作品</div>
      <div style="font-size:12px;color:#aaa;margin-bottom:14px;">点上方「写作」创建，或「导入TXT」导入本地小说</div>
      <button onclick="importTxtNovel()" style="padding:10px 20px;background:linear-gradient(135deg,#10b981,#059669);border:none;border-radius:20px;color:#fff;font-size:13px;font-weight:700;cursor:pointer;">导入本地TXT小说</button>
    </div>`;
    return;
  }
  section.innerHTML = S.novels.map((n, ni) => {
    const chapCount = (n.chapters||[]).length;
    const wordCount = (n.chapters||[]).reduce((s,c)=>(s+(c.content||'').length),0);
    const chars = (n.charIds||[n.charId]).filter(Boolean).map(id => getChar(id)?.name || '').filter(Boolean).join('、') || '';
    const grad = gradients[ni % gradients.length];
    const lastChapTitle = chapCount > 0 ? n.chapters[chapCount-1].title : null;
    const isImported = !!n.isImported;
    return `<div class="novel-card-jj" onclick="openNovel('${n.id}')">
      <div class="novel-cover-jj" style="background:${grad};overflow:hidden;">
        ${(n.cover && (n.cover.startsWith('http') || n.cover.startsWith('data:')))
          ? `<img src="${n.cover}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;">`
          : `<span style="font-size:26px;">${n.cover||'书'}</span>`}
        <div class="novel-cover-badge">${chapCount}章</div>
      </div>
      <div class="novel-info-jj">
        <div style="display:flex;align-items:center;gap:5px;">
          <div class="novel-title-jj" style="flex:1;">${escHtml(n.title)}</div>
          ${isImported ? '<span style="font-size:9px;padding:1px 5px;border-radius:6px;background:#e8f8f3;color:#10b981;font-weight:700;flex-shrink:0;">导入</span>' : ''}
        </div>
        ${chars ? `<div class="novel-author-jj">✦ ${escHtml(chars)}</div>` : ''}
        <div class="novel-desc-jj">${escHtml(n.desc||'暂无简介')}</div>
        ${lastChapTitle ? `<div style="font-size:10px;color:#10b981;margin-top:2px;">最新：${escHtml(lastChapTitle)}</div>` : ''}
        <div class="novel-meta-row">
          <span class="novel-status-badge ${chapCount>0?'novel-status-ongoing':'novel-status-complete'}">${isImported ? '已导入' : (chapCount>0?'创作中':'未开始')}</span>
          ${n.genre ? `<span class="novel-tag-jj">${escHtml(n.genre)}</span>` : ''}
          <span class="novel-meta-jj">${wordCount > 0 ? `${(wordCount/1000).toFixed(1)}千字` : ''}</span>
        </div>
      </div>
    </div>`;
  }).join('');
}

function switchNovelCat(el, cat) {
  // 兼容旧调用
  switchNovelGender(cat === 'shelf' ? 'shelf' : 'nv');
}
function switchNovelTab(el, tab) {
  document.querySelectorAll('.novel-tab-item').forEach(e=>e.classList.remove('active'));
  el.classList.add('active');
}

// ==================== 推荐小说详情（AI生成设定）====================
let recNovelState = { title: '', meta: '', grad: '', emoji: '书', settings: null, catKey: '' };

function openRecommendedNovel(title, meta, grad, emoji, catKey) {
  recNovelState = { title, meta: meta||'', grad: grad||'linear-gradient(145deg,#e8c89a,#8b4513)', emoji: emoji||'书', settings: null, catKey: catKey||'' };
  const titleEl = document.getElementById('rec-novel-title');
  const metaEl  = document.getElementById('rec-novel-meta');
  if (titleEl) titleEl.textContent = title;
  if (metaEl)  metaEl.textContent  = meta ? `【${meta}】` : '';
  showScreen('screen-novel-rec-detail');
  renderRecNovelBody(null, true);
  aiGenerateRecNovelSettings();
}

function renderRecNovelBody(settings, loading) {
  const body = document.getElementById('rec-novel-body');
  if (!body) return;
  if (loading) {
    body.innerHTML = `
      <div style="text-align:center;padding:60px 20px;">
        <div style="font-size:48px;margin-bottom:16px;">${recNovelState.emoji}</div>
        <div style="font-size:16px;font-weight:800;color:#6b2e08;margin-bottom:8px;">《${escHtml(recNovelState.title)}》</div>
        <div style="font-size:13px;color:#a08060;margin-bottom:8px;">AI 正在生成详细角色与故事设定…</div>
        <div style="font-size:11px;color:#c8a882;margin-bottom:20px;">包含主角姓名、外貌、性格、家庭背景、职业等详细信息</div>
        <div class="loading-dots" style="justify-content:center;"><span></span><span></span><span></span></div>
      </div>`;
    return;
  }
  if (!settings) {
    body.innerHTML = `<div style="text-align:center;padding:40px;color:#aaa;">设定生成失败，请刷新重试</div>`;
    return;
  }

  // Build tags HTML
  const tagsHtml = (settings.tags || []).map(t =>
    `<span style="font-size:10px;background:#fef3c7;color:#92400e;padding:2px 8px;border-radius:10px;font-weight:600;">${escHtml(t)}</span>`
  ).join('');

  // Build detailed character cards
  const charsHtml = (settings.characters || []).map((c, i) => {
    const infoRows = [
      c.gender ? `<div style="display:flex;gap:4px;align-items:baseline;"><span style="color:#c8a882;font-size:10px;flex-shrink:0;">性别</span><span style="font-size:11px;color:#4a3020;">${escHtml(c.gender)}</span></div>` : '',
      c.age    ? `<div style="display:flex;gap:4px;align-items:baseline;"><span style="color:#c8a882;font-size:10px;flex-shrink:0;">年龄</span><span style="font-size:11px;color:#4a3020;">${escHtml(c.age)}</span></div>` : '',
      c.occupation ? `<div style="display:flex;gap:4px;align-items:baseline;"><span style="color:#c8a882;font-size:10px;flex-shrink:0;">职业</span><span style="font-size:11px;color:#4a3020;">${escHtml(c.occupation)}</span></div>` : '',
      c.family ? `<div style="display:flex;gap:4px;align-items:baseline;"><span style="color:#c8a882;font-size:10px;flex-shrink:0;">家庭</span><span style="font-size:11px;color:#4a3020;">${escHtml(c.family)}</span></div>` : '',
      c.appearance ? `<div style="display:flex;gap:4px;align-items:baseline;"><span style="color:#c8a882;font-size:10px;flex-shrink:0;">外貌</span><span style="font-size:11px;color:#4a3020;line-height:1.5;">${escHtml(c.appearance)}</span></div>` : '',
      c.personality ? `<div style="display:flex;gap:4px;align-items:baseline;"><span style="color:#c8a882;font-size:10px;flex-shrink:0;">性格</span><span style="font-size:11px;color:#4a3020;line-height:1.5;">${escHtml(c.personality)}</span></div>` : '',
    ].filter(Boolean).join('');

    return `
    <div style="background:#fff8f3;border:1px solid #e8d5c4;border-radius:12px;padding:11px 13px;margin-bottom:10px;">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
        <div style="width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#f8e8d8,#e8c8a8);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;">${c.emoji||'👤'}</div>
        <div>
          <div style="display:flex;align-items:center;gap:6px;">
            <span style="font-size:15px;font-weight:800;color:#2c1810;" id="rec-char-name-${i}">${escHtml(c.name)}</span>
            <span style="font-size:10px;color:#10b981;background:#e8f8f5;padding:1px 7px;border-radius:8px;font-weight:600;">${escHtml(c.role||'主角')}</span>
          </div>
          ${c.occupation ? `<div style="font-size:11px;color:#a08060;margin-top:1px;">${escHtml(c.occupation)}</div>` : ''}
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 12px;margin-bottom:8px;padding:8px;background:#fdf5ef;border-radius:8px;">
        ${infoRows}
      </div>
      ${c.desc ? `<div style="font-size:11px;color:#6b4a2a;line-height:1.7;padding-top:4px;border-top:1px solid #f0e0d0;" id="rec-char-desc-${i}">${escHtml(c.desc)}</div>` : ''}
      <button onclick="editRecCharSetting(${i})" style="margin-top:7px;font-size:11px;color:#8b4513;background:transparent;border:1px dashed #c8a882;border-radius:6px;padding:3px 10px;cursor:pointer;">✏️ 编辑设定</button>
    </div>`;
  }).join('');

  body.innerHTML = `
    <!-- 封面信息 -->
    <div style="display:flex;gap:12px;align-items:flex-start;margin-bottom:14px;">
      <div style="width:76px;height:96px;border-radius:10px;background:${recNovelState.grad};display:flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 6px 18px rgba(0,0,0,0.2);">
        <span style="font-size:34px;">${recNovelState.emoji}</span>
      </div>
      <div style="flex:1;min-width:0;">
        <div style="font-size:16px;font-weight:800;color:#2c1810;">《${escHtml(recNovelState.title)}》</div>
        <div style="font-size:12px;color:var(--primary);margin-top:2px;">${escHtml(recNovelState.meta)}</div>
        ${tagsHtml ? `<div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:5px;">${tagsHtml}</div>` : ''}
        <div style="font-size:11px;color:#6b4a2a;margin-top:6px;line-height:1.7;padding:8px;background:#fdf5ef;border-radius:8px;" id="rec-novel-synopsis">${escHtml(settings.synopsis||'')}</div>
        <button onclick="editRecSynopsis()" style="margin-top:5px;font-size:11px;color:#8b4513;background:transparent;border:1px dashed #c8a882;border-radius:6px;padding:3px 10px;cursor:pointer;">✏️ 编辑简介</button>
      </div>
    </div>

    <!-- 主角设定 -->
    <div style="font-size:13px;font-weight:700;color:#6b2e08;margin-bottom:8px;display:flex;align-items:center;gap:6px;">
      详细角色设定
      <button onclick="refreshRecNovelSettings()" style="font-size:11px;color:#8b4513;background:#fff8f3;border:1px solid #e8d5c4;border-radius:8px;padding:2px 8px;cursor:pointer;">重新生成</button>
    </div>
    ${charsHtml}

    <!-- 故事世界观 -->
    <div style="font-size:13px;font-weight:700;color:#6b2e08;margin:10px 0 7px;display:flex;align-items:center;gap:6px;">世界观 / 故事背景</div>
    <div style="background:#fff8f3;border:1px solid #e8d5c4;border-radius:10px;padding:10px 12px;font-size:11px;color:#6b4a2a;line-height:1.8;" id="rec-novel-worldview">${escHtml(settings.worldview||'')}</div>
    <button onclick="editRecWorldview()" style="margin-top:6px;font-size:11px;color:#8b4513;background:transparent;border:1px dashed #c8a882;border-radius:6px;padding:3px 10px;cursor:pointer;">✏️ 编辑世界观</button>

    ${settings.plotline ? `
    <!-- 核心故事线 -->
    <div style="font-size:13px;font-weight:700;color:#6b2e08;margin:10px 0 7px;">核心故事线</div>
    <div style="background:#fff8f3;border:1px solid #e8d5c4;border-radius:10px;padding:10px 12px;font-size:11px;color:#6b4a2a;line-height:1.8;">${escHtml(settings.plotline)}</div>
    ` : ''}

    <!-- 提示 -->
    <div style="margin-top:14px;padding:10px 12px;background:#e8f8f5;border-radius:8px;font-size:11px;color:#2d9da6;line-height:1.6;">
      对设定满意后，点击底部「创建并开始写作」即可让 AI 根据这些设定创作小说
    </div>`;
}

async function aiGenerateRecNovelSettings() {
  const title = recNovelState.title;
  const catData = NOVEL_CATS_DATA[recNovelState.catKey] || null;
  const genreHint = catData ? `本书所属分类：【${catData.label}】，类型风格：${catData.theme}` : '';
  const isNan = catData?.gender === 'nan';
  if (!S.settings.apiUrl || !S.settings.apiKey) {
    recNovelState.settings = generateDefaultRecSettings(title, catData);
    renderRecNovelBody(recNovelState.settings, false);
    return;
  }
  try {
    const prompt = `你是一位专业的网络小说编剧，请根据小说名《${title}》${genreHint ? '，' + genreHint : ''}，为这部小说创作详细的角色设定和故事设定。

【最重要的规则】：小说名《${title}》是一切设定的核心依据。你必须仔细分析书名中暗含的信息：
- 如果书名提到"总裁"、"霸总"、"CEO"、"董事长"，男主职业必须是企业总裁/CEO/董事长，不能是医生、警察、刑警等
- 如果书名提到"医生"、"医院"、"大夫"、"医仙"，职业必须是医生/外科医生等
- 如果书名提到"刑警"、"警察"、"探案"、"破案"，职业必须是刑警/警察
- 如果书名提到"将军"、"军人"、"战神"，职业必须是军人/将军
- 如果书名提到"皇上"、"皇帝"、"太子"等，必须是古代皇室背景
- 如果书名提到"仙"、"修炼"、"道"，必须是修仙/仙侠背景
- 角色人设、故事简介、世界观必须完全一致，不能相互矛盾
- 故事简介中出现的角色职业/身份，必须与人设中完全一致

【要求】严格按如下JSON格式输出，字段完整，不要有多余内容或markdown标记。所有描述必须紧扣小说类型与标题，禁止套用千篇一律的模板语言：
{
  "synopsis": "吸引读者的故事简介，200字左右，需包含：主角的具体处境/困境、核心矛盾冲突、情感张力、故事亮点。语言生动，像真正的网站封面简介。简介中出现的角色职业和身份必须与characters字段完全一致",
  "characters": [
    {
      "name": "主角的具体中文名字（2-3个字，符合分类设定，如古代用古典名、现代用现代名、都市用普通名）",
      "role": "主角",
      "emoji": "合适的emoji",
      "gender": "${isNan ? '男' : '女'}",
      "age": "具体年龄（如：23岁）",
      "appearance": "详细外貌描述，70字以上，包含：身高体型、发型发色、眼睛特征、肤色、最显眼的气质特征、标志性的外貌细节",
      "personality": "详细性格特点，60字以上，至少4个鲜明特质，要有矛盾感和立体感，说明内外反差",
      "family": "家庭背景与成长环境，50字以上，包含原生家庭状况、重要的童年/成长经历对性格的影响",
      "occupation": "具体职业/身份——必须严格根据书名《${title}》来确定，不能与书名暗示的身份冲突",
      "desc": "综合人物介绍，150字以上，包含：完整成长经历、人生转折点、内心深层动机、与故事核心矛盾的关联。职业描述必须与occupation字段完全一致"
    },
    {
      "name": "男/女主角的具体中文名字（2-3个字）",
      "role": "${isNan ? '女主角' : '男主角'}",
      "emoji": "合适的emoji",
      "gender": "${isNan ? '女' : '男'}",
      "age": "具体年龄",
      "appearance": "详细外貌描述，60字以上，有记忆点的外貌特征",
      "personality": "详细性格特点，50字以上，有立体感",
      "family": "家庭背景，40字以上",
      "occupation": "具体职业/身份——必须严格根据书名《${title}》来确定，不能与书名暗示的身份冲突",
      "desc": "人物介绍及与主角关系，120字以上，包含成长经历、与主角的初识方式、关系发展的矛盾点。职业描述必须与occupation字段完全一致"
    }
  ],
  "worldview": "详细的世界观和故事背景，150字以上，必须紧扣本书类型：包含时代背景（具体年代或架空设定）、地理环境或空间设定、该世界的核心运作规则（权力体系/修炼体系/科技体系等）、主要社会矛盾",
  "plotline": "核心故事线，120字以上，包含明确的开端（触发事件）、中段发展（主要矛盾升级过程）、情感线索与主线的交织方式、读者想追更的悬念点",
  "tags": ["标签1", "标签2", "标签3", "标签4"]
}
只输出JSON对象，不要任何前缀、后缀或说明文字。`;
    const baseUrl = (S.settings.apiUrl||'').replace(/\/+$/, '').replace(/\/v1$/, '');
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
      body: JSON.stringify({ model: S.settings.apiModel || 'gpt-4o-mini', max_tokens: 4000, messages: [{ role: 'user', content: prompt }], temperature: 0.85 })
    });
    const data = await resp.json();
    let text = data.choices?.[0]?.message?.content?.trim() || '';
    text = text.replace(/```json|```/g, '').trim();
    // JSON截断兜底：尝试自动修复不完整的JSON
    if (text && !text.endsWith('}')) {
      const lastBrace = text.lastIndexOf('}');
      if (lastBrace > 0) {
        text = text.substring(0, lastBrace + 1);
        const opens = (text.match(/\{/g)||[]).length;
        const closes = (text.match(/\}/g)||[]).length;
        for (let i = 0; i < opens - closes; i++) text += '}';
      }
    }
    const settings = JSON.parse(text);
    recNovelState.settings = settings;
    renderRecNovelBody(settings, false);
  } catch(e) {
    recNovelState.settings = generateDefaultRecSettings(title, catData);
    renderRecNovelBody(recNovelState.settings, false);
  }
}

function generateDefaultRecSettings(title, catData) {
  const catLabel = catData?.label || '';
  const catTheme = catData?.theme || '';
  const isNan = catData?.gender === 'nan';
  const maleNames = ['陆云深','沈墨渊','顾北辰','裴衍之','霍凛','江时序','宋予安'];
  const femaleNames = ['叶知汐','苏锦言','顾婉宁','陆芷柔','沈月棠','林晚意','谢云舒'];
  const heroName = isNan ? maleNames[Math.floor(Math.random()*maleNames.length)] : femaleNames[Math.floor(Math.random()*femaleNames.length)];
  const partnerName = isNan ? femaleNames[Math.floor(Math.random()*femaleNames.length)] : maleNames[Math.floor(Math.random()*maleNames.length)];

  // ── 根据书名关键词推断职业（最高优先级）──
  function inferOccFromTitle(t, mainRole) {
    const isMale = mainRole === 'male';
    // 总裁/商业系
    if (/总裁|CEO|董事长|首席|霸总|富豪|亿万|豪门|商业帝国|集团/.test(t)) {
      return isMale ? '某跨国集团总裁' : '集团旗下品牌总监';
    }
    // 军事/警察系
    if (/将军|战神|兵王|特种兵|军官|战士|士兵/.test(t)) {
      return isMale ? '特种部队退役上校' : '军队文职研究员';
    }
    if (/警察|刑警|警探|公安|侦探|法医|警督/.test(t)) {
      return isMale ? '刑侦支队队长' : '法医鉴定师';
    }
    // 医疗系
    if (/医生|外科|手术|医院|医师|救护|医学/.test(t)) {
      return isMale ? '神经外科主任医师' : '急诊科住院医师';
    }
    // 法律系
    if (/律师|法官|检察|法律|律所/.test(t)) {
      return isMale ? '知名律所合伙人律师' : '刑事辩护律师';
    }
    // 娱乐/明星系
    if (/明星|影帝|影后|演员|娱乐圈|偶像|歌手/.test(t)) {
      return isMale ? '顶流影帝' : '影视新星';
    }
    // 皇室/古代系
    if (/王爷|皇上|皇帝|太子|侯爷|将军|帝王/.test(t)) {
      return isMale ? '当朝异姓王爷' : '丞相府嫡女';
    }
    if (/王妃|皇后|贵妃|娘娘|公主/.test(t)) {
      return isMale ? '当朝异姓王爷' : '皇室嫡公主';
    }
    // 修仙/玄幻系
    if (/仙|修炼|宗门|灵根|丹药|法宝/.test(t)) {
      return isMale ? '剑阁首席弟子' : '医道传承弟子';
    }
    // 老师/校园系
    if (/老师|教师|教授|学校|学院|校园/.test(t)) {
      return isMale ? '高校历史学教授' : '中学语文老师';
    }
    // 科技系
    if (/程序员|黑客|AI|机器人|科技|工程师/.test(t)) {
      return isMale ? '人工智能研究员' : '软件架构师';
    }
    // 默认：根据分类
    const catKey = Object.keys({'都市':'都市','玄幻':'玄幻','仙侠':'仙侠','历史':'历史','科幻':'科幻'}).find(k => catLabel.includes(k)) || '都市';
    const defaults = {
      '都市': isMale ? ['大型律所高级律师','重点科室主任医师','跨国企业战略总监'] : ['电视台首席记者','金融机构风控经理','设计公司创意总监'],
      '玄幻': isMale ? ['天罚院首席法阵师','战神殿镇守使'] : ['天机阁神算传人','圣女骑士团团长'],
      '仙侠': isMale ? ['剑阁亲传弟子','太虚宫执法使'] : ['灵医阁传承弟子','天音宗首席乐师弟子'],
      '历史': isMale ? ['兵部侍郎','边关守备将军'] : ['太医院女医官','内务府账簿主管'],
      '科幻': isMale ? ['星际联盟特战队长','基因实验室首席研究员'] : ['飞行器结构工程师','星际医疗舰船医'],
    };
    const pool = defaults[catKey] || defaults['都市'];
    return pool[Math.floor(Math.random() * pool.length)];
  }

  const heroOcc = inferOccFromTitle(title, isNan ? 'male' : 'female');
  const partnerOcc = inferOccFromTitle(title, isNan ? 'female' : 'male') || (isNan ? '知名集团总裁' : '集团总裁');
  const catKey = Object.keys({'都市':'都市','玄幻':'玄幻','仙侠':'仙侠','历史':'历史','科幻':'科幻'}).find(k => catLabel.includes(k)) || '都市';

  return {
    synopsis: `《${title}》：${heroName}身为${heroOcc}，本以为人生轨迹已然定型，却因一场突如其来的变故，与${partnerName}（${partnerOcc}）的命运意外交织。两人之间横亘着身份、立场乃至过去秘密的重重阻碍，却在无数次并肩与对峙中，渐渐割舍不下彼此。${catTheme ? catTheme.substring(0,30) + '。' : ''}情感与成长交织，热血与温柔并行，一段跌宕起伏的故事就此展开。`,
    characters: [
      {
        name: heroName, role: '主角', emoji: isNan ? '⚔️' : '✨',
        gender: isNan ? '男' : '女', age: isNan ? '24岁' : '22岁',
        appearance: isNan
          ? '身高182cm，肩宽背阔，剑眉下一双棕黑色深邃眼眸，瞳孔微深，眼神锐利却藏着几分克制。线条硬朗的面庞常年没什么表情，嘴角压着，显出一种沉冷的气场。左手腕有一道不明显的旧疤'
          : '身高165cm，身形纤而不弱，单眼皮，黑色眸子又清又亮，鼻梁挺，嘴唇形状好看。平时扎马尾，几缕碎发贴着脸颊，素颜也有种干净利落的好看，笑起来才显露出藏在严肃外表下的温度',
        personality: isNan
          ? '外冷内热，话不多但字字有分量；认死理，一旦认定的事十头牛拉不回来；对自己狠，受伤也能硬撑不吭声；对少数人有出乎意料的照顾和温柔，但绝不会承认'
          : '看着软实则韧，被逼急了会反咬一口；记性好，记仇也记恩；嘴硬心软，明明在意得要命却还要装不在乎；在专业上有近乎偏执的严谨，私下里偶尔会莫名有点好笑',
        family: `父母早年因变故离异，${heroName}跟随${isNan ? '母亲' : '父亲'}长大，从小在压力中养成了独立和要强的性子。家中还有一个需要照顾的至亲，这是他/她拼命向上走的最大动力之一`,
        occupation: heroOcc,
        desc: `${heroName}从小在艰难环境中长大，凭自身努力成为${heroOcc}。工作中是同事眼中最靠得住的人，私下却很少真正打开心扉。内心深处渴望被人看见，却又怕被人靠近。直到遇见${partnerName}，某些被压得严严实实的东西才开始松动，而这场意外相遇，也将彻底改变两人的命运走向。`
      },
      {
        name: partnerName, role: isNan ? '女主角' : '男主角', emoji: isNan ? '🌸' : '🌟',
        gender: isNan ? '女' : '男', age: isNan ? '21岁' : '26岁',
        appearance: isNan
          ? '身高168cm，气质冷白，眼尾微微上扬，一双杏眸平静时有种凉意，动情时却又极为勾人。总是穿得很干净，浅色系，头发柔柔地垂着，像一幅没有温度的画，却让人不由自主地想靠近'
          : '身高187cm，体型宽肩窄腰，骨相极好，五官英俊，但更令人印象深刻的是他身上那种近乎压迫感的气场。眼神习惯性地漠然，偶尔一瞥过来，像在看穿人',
        personality: isNan
          ? '习惯用冷漠保护自己；对多数人礼貌疏离，对少数人会有令人意外的直接和坦诚；在感情上后知后觉，但一旦认定就极其专一'
          : '习惯掌控全局，不喜欢意外；原则性强，对背叛零容忍；对真正在乎的人会有令人意想不到的耐心和温柔',
        family: isNan
          ? `出身显赫家族，表面拥有旁人羡慕的一切，内里却有不足为外人道的裂缝。与家族之间存在无法回避的矛盾，让她在光鲜背后始终独自撑着一重无形的压力`
          : `家世背景举足轻重，却并非所有家族期望都是他愿意承担的。与父辈之间有横亘多年的心结，使他在权力与自我之间走得格外孤独`,
        occupation: partnerOcc,
        desc: `${partnerName}的成长是被审视和期待构成的。成为${partnerOcc}既是天赋使然，也是某种执念。与${heroName}初遇时，两人就站在对立的位置上；但随着接触加深，他/她发现${heroName}是少数几个让自己真正想要靠近的人。感情萌发得又慢又深，深到连自己都措手不及。`
      }
    ],
    worldview: catTheme
      ? `故事背景：${catTheme}。${catKey === '都市' ? `时间线设定在当代都市，以${heroOcc}和${partnerOcc}所在的行业为舞台，规则与人情并行，现实与情感交织` : catKey === '玄幻' ? `世界由修炼等级划分强弱，天赋高低决定命运起点。${catTheme}` : `这个世界有其独特的运作法则，以《${title}》的核心背景为基础展开`}`
      : `故事发生在以《${title}》为背景的世界中。这里的人们被身份、职业和命运所定义，却又都在各自的框架里寻找突破，最无法预测的变量，永远是人与人之间那点说不清的牵连`,
    plotline: `故事以${heroName}（${heroOcc}）与${partnerName}（${partnerOcc}）因一个意外事件不得不产生交集开始，初遇时两人关系剑拔弩张。随着事件发展，双方不得不携手合作，却在合作中逐渐发现彼此的真实面目远比表面复杂。主线矛盾与情感线互相推进，读者追更的核心悬念在于：两人之间的重重阻碍能否化解，以及他们能否在代价与选择之间走到最后。`,
    tags: [catLabel, isNan ? '热血成长' : '甜虐情感', heroOcc.substring(0, 4), '逆袭']
  };
}

function refreshRecNovelSettings() {
  renderRecNovelBody(null, true);
  aiGenerateRecNovelSettings();
}

function editRecCharSetting(idx) {
  if (!recNovelState.settings) return;
  const c = recNovelState.settings.characters[idx];
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title" style="color:#8b4513;">编辑角色设定</div>
    <label style="font-size:12px;color:#8b4513;font-weight:600;">角色名称</label>
    <input id="edit-char-name" class="input-field" value="${escHtml(c.name)}" style="margin:4px 0 8px;border-color:#e8d5c4;">
    <label style="font-size:12px;color:#8b4513;font-weight:600;">角色类型</label>
    <input id="edit-char-role" class="input-field" value="${escHtml(c.role||'')}" style="margin:4px 0 8px;border-color:#e8d5c4;">
    <label style="font-size:12px;color:#8b4513;font-weight:600;">年龄</label>
    <input id="edit-char-age" class="input-field" value="${escHtml(c.age||'')}" style="margin:4px 0 8px;border-color:#e8d5c4;">
    <label style="font-size:12px;color:#8b4513;font-weight:600;">职业/身份</label>
    <input id="edit-char-occ" class="input-field" value="${escHtml(c.occupation||'')}" style="margin:4px 0 8px;border-color:#e8d5c4;">
    <label style="font-size:12px;color:#8b4513;font-weight:600;">外貌描述</label>
    <textarea id="edit-char-app" class="input-field" rows="2" style="margin:4px 0 8px;border-color:#e8d5c4;">${escHtml(c.appearance||'')}</textarea>
    <label style="font-size:12px;color:#8b4513;font-weight:600;">性格特点</label>
    <input id="edit-char-per" class="input-field" value="${escHtml(c.personality||'')}" style="margin:4px 0 8px;border-color:#e8d5c4;">
    <label style="font-size:12px;color:#8b4513;font-weight:600;">家庭背景</label>
    <input id="edit-char-fam" class="input-field" value="${escHtml(c.family||'')}" style="margin:4px 0 8px;border-color:#e8d5c4;">
    <label style="font-size:12px;color:#8b4513;font-weight:600;">综合介绍</label>
    <textarea id="edit-char-desc" class="input-field" rows="3" style="margin:4px 0 8px;border-color:#e8d5c4;">${escHtml(c.desc||'')}</textarea>
    <button class="btn btn-primary full-width mt8" style="background:linear-gradient(135deg,#c8a882,#8b4513);border:none;" onclick="saveEditRecChar(${idx})">保存</button>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">取消</button>
  `);
}

function saveEditRecChar(idx) {
  const c = recNovelState.settings.characters[idx];
  c.name        = document.getElementById('edit-char-name')?.value?.trim() || c.name;
  c.role        = document.getElementById('edit-char-role')?.value?.trim() || c.role;
  c.age         = document.getElementById('edit-char-age')?.value?.trim() || c.age;
  c.occupation  = document.getElementById('edit-char-occ')?.value?.trim() || c.occupation;
  c.appearance  = document.getElementById('edit-char-app')?.value?.trim() || c.appearance;
  c.personality = document.getElementById('edit-char-per')?.value?.trim() || c.personality;
  c.family      = document.getElementById('edit-char-fam')?.value?.trim() || c.family;
  c.desc        = document.getElementById('edit-char-desc')?.value?.trim() || c.desc;
  closeModal();
  renderRecNovelBody(recNovelState.settings, false);
}

function editRecSynopsis() {
  if (!recNovelState.settings) return;
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title" style="color:#8b4513;">编辑故事简介</div>
    <textarea id="edit-rec-synopsis" class="input-field" rows="5" style="border-color:#e8d5c4;">${escHtml(recNovelState.settings.synopsis||'')}</textarea>
    <button class="btn btn-primary full-width mt8" style="background:linear-gradient(135deg,#c8a882,#8b4513);border:none;" onclick="saveEditRecSynopsis()">保存</button>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">取消</button>
  `);
}
function saveEditRecSynopsis() {
  if (!recNovelState.settings) return;
  recNovelState.settings.synopsis = document.getElementById('edit-rec-synopsis')?.value?.trim() || recNovelState.settings.synopsis;
  closeModal();
  renderRecNovelBody(recNovelState.settings, false);
}

function editRecWorldview() {
  if (!recNovelState.settings) return;
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title" style="color:#8b4513;">编辑世界观</div>
    <textarea id="edit-rec-worldview" class="input-field" rows="5" style="border-color:#e8d5c4;">${escHtml(recNovelState.settings.worldview||'')}</textarea>
    <button class="btn btn-primary full-width mt8" style="background:linear-gradient(135deg,#c8a882,#8b4513);border:none;" onclick="saveEditRecWorldview()">保存</button>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">取消</button>
  `);
}
function saveEditRecWorldview() {
  if (!recNovelState.settings) return;
  recNovelState.settings.worldview = document.getElementById('edit-rec-worldview')?.value?.trim() || recNovelState.settings.worldview;
  closeModal();
  renderRecNovelBody(recNovelState.settings, false);
}

function startReadingRecNovel() {
  const settings = recNovelState.settings;
  if (!settings) { alert('设定还未加载完成，请稍候'); return; }
  const catData = NOVEL_CATS_DATA[recNovelState.catKey] || null;
  // Create a novel in S.novels with the AI-generated settings baked in
  const n = {
    id: 'novel_' + Date.now(),
    title: recNovelState.title,
    cover: recNovelState.emoji,
    desc: settings.synopsis || '',
    charIds: [], charId: null, charName: '',
    wbIds: [], wbId: null,
    chapters: [],
    targetWords: 800,
    enableComments: false,
    recCharSettings: settings.characters || [],
    recWorldview: settings.worldview || '',
    genre: catData ? catData.label : '',
    catKey: recNovelState.catKey
  };
  S.novels.push(n);
  saveNovels(S.novels);
  S.currentNovelId = n.id;
  const titleEl = document.getElementById('novel-reader-title');
  const subtitleEl = document.getElementById('novel-reader-subtitle');
  if (titleEl) titleEl.textContent = n.title;
  if (subtitleEl) subtitleEl.textContent = `${catData ? '【' + catData.label + '】· ' : ''}0章`;
  renderNovelReader(n);
  showScreen('screen-novel-reader');
}

function createNovel() {
  const charCheckboxes = S.chars.length > 0 
    ? S.chars.map(c => `<label style="display:flex;align-items:center;gap:8px;padding:5px 0;cursor:pointer;border-bottom:1px solid #f0e8e0;">
        <input type="checkbox" class="novel-char-check" value="${c.id}" style="accent-color:#8b4513;">
        <div style="width:28px;height:28px;border-radius:50%;overflow:hidden;flex-shrink:0;background:#e8d5c4;display:flex;align-items:center;justify-content:center;font-size:14px;">${c.avatar?`<img src="${c.avatar}" style="width:100%;height:100%;object-fit:cover;">`:getEmojiAvatar(c.name)}</div>
        <span style="font-size:13px;color:#2c1810;">${escHtml(c.name)}</span>
      </label>`).join('')
    : '<div style="font-size:12px;color:#aaa;">暂无角色，请先创建角色</div>';
  
  const wbCheckboxes = S.worldbooks.length > 0
    ? S.worldbooks.map(w => `<label style="display:flex;align-items:center;gap:8px;padding:5px 0;cursor:pointer;border-bottom:1px solid #f0e8e0;">
        <input type="checkbox" class="novel-wb-check" value="${w.id}" style="accent-color:#8b4513;">
        <span style="font-size:13px;color:#2c1810;">${escHtml(w.name)}</span>
      </label>`).join('')
    : '<div style="font-size:12px;color:#aaa;">暂无世界书</div>';

  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title" style="color:var(--accent);">创建新小说</div>
    
    <div style="margin-bottom:6px;">
      <label style="font-size:12px;color:var(--accent);font-weight:600;">小说封面图片</label>
      <div style="display:flex;gap:6px;margin-top:6px;">
        <button type="button" onclick="importNovelCoverFile()" style="flex:1;padding:8px 0;font-size:12px;background:rgba(79,184,176,0.08);border:1px solid var(--border);border-radius:6px;color:var(--accent);cursor:pointer;font-weight:600;">📂 本地图片</button>
        <button type="button" onclick="importNovelCoverUrl()" style="flex:1;padding:8px 0;font-size:12px;background:rgba(79,184,176,0.08);border:1px solid var(--border);border-radius:6px;color:var(--accent);cursor:pointer;font-weight:600;">🔗 图片URL</button>
      </div>
      <div id="novel-cover-preview" style="margin-top:8px;text-align:center;">
        <div style="position:relative;display:inline-block;">
          <img id="novel-cover-img-preview" src="" style="width:64px;height:80px;object-fit:cover;border-radius:6px;border:2px solid var(--primary);display:none;">
          <span id="novel-cover-clear-btn" onclick="clearNovelCoverImage()" style="display:none;position:absolute;top:-6px;right:-6px;width:18px;height:18px;background:#ff3b30;color:#fff;border-radius:50%;font-size:11px;cursor:pointer;align-items:center;justify-content:center;font-weight:700;line-height:1;">✕</span>
        </div>
        <div id="novel-cover-preview-label" style="font-size:11px;color:var(--text2);margin-top:4px;">未设置封面图片，将使用默认书本图标</div>
      </div>
      <input id="new-novel-cover" type="hidden" value="书">
    </div>
    
    <label style="font-size:12px;color:var(--accent);font-weight:600;">小说名称 *</label>
    <input id="new-novel-title" class="input-field" placeholder="请输入小说名称" style="margin-top:4px;">
    
    <label style="font-size:12px;color:var(--accent);font-weight:600;margin-top:8px;display:block;">小说简介</label>
    <textarea id="new-novel-desc" class="input-field" rows="3" placeholder="用几句话介绍你的故事..." style="margin-top:4px;"></textarea>
    
    <label style="font-size:12px;color:var(--accent);font-weight:600;margin-top:8px;display:block;">关联角色（可多选）</label>
    <div style="padding:6px 8px;background:rgba(79,184,176,0.06);border-radius:6px;border:1px solid var(--border);max-height:120px;overflow-y:auto;margin-top:4px;">${charCheckboxes}</div>
    
    <label style="font-size:12px;color:var(--accent);font-weight:600;margin-top:8px;display:block;">关联世界书（可多选）</label>
    <div style="padding:6px 8px;background:rgba(79,184,176,0.06);border-radius:6px;border:1px solid var(--border);max-height:100px;overflow-y:auto;margin-top:4px;">${wbCheckboxes}</div>
    
    <label style="font-size:12px;color:var(--accent);font-weight:600;margin-top:8px;display:block;">每章目标字数</label>
    <select id="new-novel-words" class="input-field" style="margin-top:4px;">
      <option value="500">约500字（短篇）</option>
      <option value="800" selected>约800字（标准）</option>
      <option value="1200">约1200字（中篇）</option>
      <option value="2000">约2000字（长篇）</option>
      <option value="3000">约3000字（超长篇）</option>
      <option value="5000">约5000字（巨篇）</option>
      <option value="8000">约8000字（史诗篇）</option>
      <option value="10000">约10000字（超史诗篇）</option>
    </select>

    <div style="margin-top:10px;padding:10px;background:rgba(79,184,176,0.07);border-radius:10px;border:1px solid var(--border);">
      <div style="font-size:12px;color:var(--accent);font-weight:700;margin-bottom:6px;">用户角色设定（可选）</div>
      <label style="font-size:12px;color:var(--text2);">为"用户"设定一个名字（即小说中 {{user}} 的称呼）</label>
      <input id="new-novel-user-name" class="input-field" placeholder="例：林晚晴 / 顾辞 / 沈绾（留空则用 {{user}}）" style="margin-top:4px;">
      <div style="font-size:11px;color:var(--text2);margin-top:4px;">小说中AI会以此名字称呼"用户"角色，无论什么名字都代表user本人</div>
    </div>
    
    <div style="margin-top:10px;border-top:1px dashed var(--border);padding-top:10px;">
      <div style="font-size:12px;color:var(--accent);font-weight:700;margin-bottom:8px;">快速设定（可选，AI辅助创作更精准）</div>
      <label style="font-size:12px;color:var(--accent);font-weight:600;">人物设定（主角们的名字、性格、关系）</label>
      <textarea id="new-novel-char-setting" class="input-field" rows="3" placeholder="例：林晚晴，25岁，冷静坚韧的法医；顾深，30岁，腹黑律师，是她的前任…" style="margin-top:4px;"></textarea>
      <label style="font-size:12px;color:var(--accent);font-weight:600;margin-top:8px;display:block;">故事设定（核心情节、世界观、背景）</label>
      <textarea id="new-novel-story-setting" class="input-field" rows="3" placeholder="例：都市言情，女主因一起陈年案件与男主再度相遇，在追查真相中重燃旧情…" style="margin-top:4px;"></textarea>
      <button type="button" onclick="aiPolishNovelSettings()" style="margin-top:8px;width:100%;padding:8px 0;font-size:12px;background:linear-gradient(135deg,var(--primary),var(--accent));border:none;border-radius:8px;color:#fff;font-weight:600;cursor:pointer;">🪄 AI 辅助润色设定</button>
      <div id="novel-polish-loading" style="display:none;text-align:center;font-size:12px;color:var(--accent);padding:6px;">AI润色中…</div>
    </div>
    
    <label style="font-size:12px;color:var(--accent);font-weight:600;margin-top:8px;display:block;">
      <input type="checkbox" id="new-novel-comments" style="accent-color:var(--primary);"> 开启NPC读者评论功能
    </label>
    <div style="font-size:11px;color:#aaa;margin-top:2px;">开启后，AI会扮演番茄小说风格的读者对章节内容发表评论</div>
    
    <button class="btn btn-primary full-width mt16" onclick="confirmCreateNovel()">开始创作</button>
  `);
  
  // Nothing to initialize for cover (image-only mode)
}

function selectCoverEmoji(el, emoji) {
  document.querySelectorAll('.cover-emoji-option').forEach(e => e.style.borderColor = 'transparent');
  el.style.borderColor = '#8b4513';
  const inp = document.getElementById('new-novel-cover');
  if (inp) inp.value = emoji;
  // Clear custom image preview
  const preview = document.getElementById('novel-cover-preview');
  if (preview) preview.style.display = 'none';
}

function importNovelCoverFile() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.onchange = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setNovelCoverImage(reader.result);
    };
    reader.readAsDataURL(file);
  };
  input.click();
}

function importNovelCoverUrl() {
  const url = prompt('请输入图片URL：');
  if (url && url.trim()) setNovelCoverImage(url.trim());
}

function setNovelCoverImage(src) {
  const inp = document.getElementById('new-novel-cover');
  if (inp) inp.value = src;
  // Show preview
  const imgEl = document.getElementById('novel-cover-img-preview');
  const clearBtn = document.getElementById('novel-cover-clear-btn');
  const label = document.getElementById('novel-cover-preview-label');
  if (imgEl) { imgEl.src = src; imgEl.style.display = 'block'; }
  if (clearBtn) clearBtn.style.display = 'flex';
  if (label) { label.textContent = '自定义封面已设置'; label.style.color = 'var(--accent)'; }
}

function clearNovelCoverImage() {
  const inp = document.getElementById('new-novel-cover');
  if (inp) inp.value = '书';
  const imgEl = document.getElementById('novel-cover-img-preview');
  const clearBtn = document.getElementById('novel-cover-clear-btn');
  const label = document.getElementById('novel-cover-preview-label');
  if (imgEl) { imgEl.src = ''; imgEl.style.display = 'none'; }
  if (clearBtn) clearBtn.style.display = 'none';
  if (label) { label.textContent = '未设置封面图片，将使用默认书本图标'; label.style.color = 'var(--text2)'; }
}
function aiPolishNovelSettings() {
  const charSetting = document.getElementById('new-novel-char-setting')?.value?.trim();
  const storySetting = document.getElementById('new-novel-story-setting')?.value?.trim();
  if (!charSetting && !storySetting) { alert('请先输入人物设定或故事设定'); return; }
  if (!S.settings.apiUrl || !S.settings.apiKey) { alert('请先在设置中配置API'); return; }
  const loadingEl = document.getElementById('novel-polish-loading');
  if (loadingEl) loadingEl.style.display = 'block';
  const prompt = `请帮我润色以下小说设定，使其更加生动、有吸引力，同时保持原意。直接输出润色后的内容，格式：
【人物设定】
（润色后的人物设定）
【故事设定】
（润色后的故事设定）
---
原始人物设定：${charSetting || '（未填写）'}
原始故事设定：${storySetting || '（未填写）'}`;
  const baseUrl = (S.settings.apiUrl||'').replace(/\/+$/, '').replace(/\/v1$/, '');
  fetch(baseUrl + '/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
    body: JSON.stringify({ model: S.settings.apiModel || 'gpt-4o-mini', max_tokens: 600, messages: [{ role: 'user', content: prompt }], temperature: 0.8 })
  }).then(r=>r.json()).then(data => {
    if (loadingEl) loadingEl.style.display = 'none';
    const text = data.choices?.[0]?.message?.content?.trim() || '';
    if (!text) return;
    const charMatch = text.match(/【人物设定】\s*([\s\S]*?)(?:【故事设定】|$)/);
    const storyMatch = text.match(/【故事设定】\s*([\s\S]*?)$/);
    if (charMatch?.[1]?.trim()) {
      const el = document.getElementById('new-novel-char-setting');
      if (el) el.value = charMatch[1].trim();
    }
    if (storyMatch?.[1]?.trim()) {
      const el = document.getElementById('new-novel-story-setting');
      if (el) el.value = storyMatch[1].trim();
    }
  }).catch(() => { if (loadingEl) loadingEl.style.display = 'none'; });
}

function confirmCreateNovel() {
  const title = document.getElementById('new-novel-title')?.value?.trim();
  if (!title) { alert('请输入小说名称'); return; }
  const charIds = Array.from(document.querySelectorAll('.novel-char-check:checked')).map(el => el.value);
  const wbIds = Array.from(document.querySelectorAll('.novel-wb-check:checked')).map(el => el.value);
  const cover = document.getElementById('new-novel-cover')?.value || '书';
  const targetWords = parseInt(document.getElementById('new-novel-words')?.value) || 800;
  const enableComments = document.getElementById('new-novel-comments')?.checked || false;
  const charSetting = document.getElementById('new-novel-char-setting')?.value?.trim() || '';
  const storySetting = document.getElementById('new-novel-story-setting')?.value?.trim() || '';
  const userProtagonistName = document.getElementById('new-novel-user-name')?.value?.trim() || '';
  const n = {
    id: 'novel_' + Date.now(),
    title, 
    charIds, charId: charIds[0] || null,
    charName: charIds.map(id => getChar(id)?.name||'').filter(Boolean).join('、') || '',
    wbIds, wbId: wbIds[0] || null,
    desc: document.getElementById('new-novel-desc')?.value?.trim() || '',
    chapters: [], cover, targetWords, enableComments,
    customCharSetting: charSetting,
    customStorySetting: storySetting,
    userProtagonistName,
    writingStyle: globalWritingStyle
  };
  S.novels.push(n);
  saveNovels(S.novels);
  closeModal();
  renderNovel();
  openNovel(n.id);
}


// ==================== AI 快速创作 ====================

// ── 通用流式/非流式请求助手（修复版） ──
// 自动尝试流式，失败或空内容时回退非流式；正确处理 [DONE] 跳出循环
async function callChatAPI(payload) {
  const baseUrl = (S.settings.apiUrl || '').replace(/\/+$/, '').replace(/\/v1$/, '');
  const headers = { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` };
  const endpoint = baseUrl + '/v1/chat/completions';

  // --- 先尝试流式 ---
  let text = '';
  try {
    const streamPayload = Object.assign({}, payload, { stream: true });
    const resp = await fetch(endpoint, { method: 'POST', mode: 'cors', credentials: 'omit', headers, body: JSON.stringify(streamPayload) });
    if (resp.ok) {
      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buf = '';
      let done = false;
      while (!done) {
        const { done: rDone, value } = await reader.read();
        if (rDone) {
          // Flush the decoder's internal buffer for any incomplete multi-byte chars
          buf += decoder.decode();
          // Process any remaining lines in buf
          if (buf.trim()) {
            const lines = buf.split('\n');
            for (const line of lines) {
              if (!line.startsWith('data: ')) continue;
              const raw = line.slice(6).trim();
              if (raw === '[DONE]') break;
              try {
                const p = JSON.parse(raw);
                const delta = p.choices?.[0]?.delta?.content || '';
                if (delta) text += delta;
              } catch {}
            }
          }
          break;
        }
        buf += decoder.decode(value, { stream: true });
        const lines = buf.split('\n');
        buf = lines.pop(); // 保留不完整的最后一行
        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const raw = line.slice(6).trim();
          if (raw === '[DONE]') { done = true; break; }
          try {
            const p = JSON.parse(raw);
            const delta = p.choices?.[0]?.delta?.content || '';
            if (delta) text += delta;
          } catch {}
        }
      }
      try { reader.cancel(); } catch {}
    }
  } catch (e) { text = ''; }

  // --- 流式无内容则回退非流式 ---
  if (!text.trim()) {
    const resp2 = await fetch(endpoint, {
      method: 'POST', mode: 'cors', credentials: 'omit', headers,
      body: JSON.stringify(Object.assign({}, payload, { stream: false }))
    });
    if (!resp2.ok) {
      const errText = await resp2.text();
      throw new Error(`HTTP ${resp2.status}: ${errText.substring(0, 300)}`);
    }
    const data2 = await resp2.json();
    if (data2.error) throw new Error(data2.error.message || 'API错误');
    text = data2.choices?.[0]?.message?.content?.trim() || '';
  }

  if (!text.trim()) throw new Error('AI未返回内容，请检查API配置');
  return text.trim();
}

// ── JSON 安全解析（去除 markdown 代码块，提取第一个 {...}） ──
function safeParseJSON(raw) {
  let s = raw.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
  const m = s.match(/\{[\s\S]*\}/);
  if (!m) throw new Error('返回格式异常，请重试');
  return JSON.parse(m[0]);
}

// 全局状态
const quickNovelState = { outlines: [], settings: null };

function showCreateNovelChoice() {
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title" style="color:var(--accent);">新建小说</div>
    <div style="font-size:13px;color:var(--text2);margin-bottom:14px;text-align:center;">选择创作方式</div>
    <div onclick="closeModal();createQuickNovel();" style="cursor:pointer;padding:14px;background:linear-gradient(135deg,rgba(79,184,176,0.12),rgba(45,157,166,0.08));border:1.5px solid var(--primary);border-radius:12px;margin-bottom:10px;">
      <div style="font-size:15px;font-weight:700;color:var(--accent);margin-bottom:4px;">AI 快速创作</div>
      <div style="font-size:12px;color:var(--text2);line-height:1.6;">只需输入简介和字数，AI 自动规划章节大纲后逐章生成。无需关联角色或世界书，支持无男主/无女主剧情。</div>
    </div>
    <div onclick="closeModal();createNovel();" style="cursor:pointer;padding:14px;background:rgba(79,184,176,0.05);border:1px solid var(--border);border-radius:12px;margin-bottom:4px;">
      <div style="font-size:15px;font-weight:700;color:var(--text);margin-bottom:4px;">标准创作</div>
      <div style="font-size:12px;color:var(--text2);line-height:1.6;">可关联角色与世界书，手动逐章填写大纲，精细控制剧情走向。</div>
    </div>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">取消</button>
  `);
}

function createQuickNovel() {
  showModal(`
    <div class="modal-handle"></div>
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:14px;">
      <span style="font-size:20px;">✨</span>
      <span style="font-size:16px;font-weight:800;color:var(--accent);">AI 快速创作</span>
    </div>

    <label style="font-size:12px;color:var(--accent);font-weight:600;">小说名称 *</label>
    <input id="qn-title" class="input-field" placeholder="给你的故事起个名字…" style="margin-top:4px;">

    <label style="font-size:12px;color:var(--accent);font-weight:600;margin-top:10px;display:block;">故事简介 *（支持无男主、无女主、群像等任意剧情类型）</label>
    <textarea id="qn-desc" class="input-field" rows="5" placeholder="例：一个女法医独自追查十年前灭门案，逐渐发现自己才是幕后黑手精心布局的最后一枚棋子…&#10;&#10;无需填写人物姓名，AI会帮你补全所有设定。" style="margin-top:4px;"></textarea>

    <div style="display:flex;gap:8px;margin-top:10px;">
      <div style="flex:1;">
        <label style="font-size:12px;color:var(--accent);font-weight:600;">预期总章数</label>
        <select id="qn-total-chapters" class="input-field" style="margin-top:4px;">
          <option value="5">5 章（短篇）</option>
          <option value="10">10 章</option>
          <option value="20" selected>20 章（中篇）</option>
          <option value="30">30 章</option>
          <option value="50">50 章（长篇）</option>
          <option value="100">100 章</option>
          <option value="150">150 章</option>
          <option value="200">200 章</option>
          <option value="300">300 章</option>
          <option value="500">500 章（超长篇）</option>
        </select>
      </div>
      <div style="flex:1;">
        <label style="font-size:12px;color:var(--accent);font-weight:600;">每章字数</label>
        <select id="qn-words" class="input-field" style="margin-top:4px;">
          <option value="500">约500字</option>
          <option value="800" selected>约800字</option>
          <option value="1200">约1200字</option>
          <option value="2000">约2000字</option>
          <option value="3000">约3000字</option>
          <option value="5000">约5000字</option>
          <option value="8000">约8000字</option>
          <option value="10000">约10000字</option>
        </select>
      </div>
    </div>

    <label style="font-size:12px;color:var(--accent);font-weight:600;margin-top:10px;display:block;">写作文风</label>
    <select id="qn-style" class="input-field" style="margin-top:4px;">
      ${Object.entries(NOVEL_WRITING_STYLES).map(([k,v])=>`<option value="${k}"${k===globalWritingStyle?' selected':''}>${v.label}</option>`).join('')}
    </select>

    <div style="margin-top:10px;padding:10px;background:rgba(79,184,176,0.06);border-radius:8px;border:1px solid var(--border);">
      <div style="font-size:12px;color:var(--text2);margin-bottom:6px;font-weight:600;">可选项</div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <label style="display:flex;align-items:center;gap:4px;font-size:12px;color:var(--text2);cursor:pointer;">
          <input type="checkbox" id="qn-no-male" style="accent-color:var(--primary);"> 无男主
        </label>
        <label style="display:flex;align-items:center;gap:4px;font-size:12px;color:var(--text2);cursor:pointer;">
          <input type="checkbox" id="qn-no-female" style="accent-color:var(--primary);"> 无女主
        </label>
        <label style="display:flex;align-items:center;gap:4px;font-size:12px;color:var(--text2);cursor:pointer;">
          <input type="checkbox" id="qn-comments" style="accent-color:var(--primary);"> 开启读者评论
        </label>
      </div>
    </div>

    ${S.worldbooks.length > 0 ? (() => {
      const wbRows = S.worldbooks.map(wb => {
        const wbId = wb.id; const wbName = escHtml(wb.name); const wbCount = (wb.entries||[]).length;
        return `<label id="qn-wb-lbl-${wbId}" style="display:flex;align-items:center;gap:8px;padding:5px 8px;border-radius:7px;cursor:pointer;background:transparent;border:1px solid transparent;transition:all 0.15s;"><input type="checkbox" class="qn-wb-check" value="${wbId}" style="accent-color:var(--primary);" onchange="(function(el){var lbl=document.getElementById('qn-wb-lbl-${wbId}');if(el.checked){lbl.style.background='rgba(79,184,176,0.1)';lbl.style.borderColor='rgba(79,184,176,0.35)';}else{lbl.style.background='transparent';lbl.style.borderColor='transparent';}})(this)"><span style="font-size:12px;color:var(--text);">${wbName}</span><span style="font-size:10px;color:var(--text2);margin-left:auto;">${wbCount}条</span></label>`;
      }).join('');
      return `<div style="margin-top:10px;padding:10px;background:rgba(79,184,176,0.06);border-radius:8px;border:1px solid var(--border);"><div style="font-size:12px;color:var(--accent);font-weight:600;margin-bottom:4px;">📖 绑定世界书（可选）</div><div style="font-size:11px;color:var(--text2);margin-bottom:6px;">AI生成内容时将严格遵循所选世界书的设定</div><div style="display:flex;flex-direction:column;gap:3px;">${wbRows}</div></div>`;
    })() : ''}

    <div id="qn-outline-loading"  style="display:none;text-align:center;padding:16px 0;color:var(--accent);font-size:13px;">
      <div style="font-size:28px;margin-bottom:6px;"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/></svg></div>
      AI 正在规划章节大纲，请稍候…
    </div>
    <div id="qn-outline-error" style="display:none;color:#ff3b30;font-size:12px;padding:6px 0;"></div>

    <button class="btn btn-primary full-width mt12" id="qn-gen-outline-btn" onclick="quickNovelGenOutline()" style="background:linear-gradient(135deg,var(--primary),var(--accent));border:none;font-weight:700;">
      AI 规划章节大纲
    </button>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">取消</button>
  `);
}

async function quickNovelGenOutline(refresh) {
  const title = document.getElementById('qn-title')?.value?.trim();
  const desc = document.getElementById('qn-desc')?.value?.trim();
  if (!title) { alert('请输入小说名称'); return; }
  if (!desc) { alert('请输入故事简介'); return; }
  if (!S.settings.apiUrl || !S.settings.apiKey) { alert('请先在设置中配置API'); return; }

  const totalChaps = parseInt(document.getElementById('qn-total-chapters')?.value) || 20;
  const wordsPerChap = parseInt(document.getElementById('qn-words')?.value) || 800;
  const styleKey = document.getElementById('qn-style')?.value || globalWritingStyle;
  const noMale = document.getElementById('qn-no-male')?.checked;
  const noFemale = document.getElementById('qn-no-female')?.checked;
  const enableComments = document.getElementById('qn-comments')?.checked;
  const wbIds = Array.from(document.querySelectorAll('.qn-wb-check:checked')).map(el => el.value);

  // Save settings
  quickNovelState.settings = { title, desc, totalChaps, wordsPerChap, styleKey, noMale, noFemale, enableComments, wbIds };

  const loadingEl = document.getElementById('qn-outline-loading');
  const errorEl = document.getElementById('qn-outline-error');
  const btn = document.getElementById('qn-gen-outline-btn');
  const refreshBtn = document.getElementById('qn-refresh-outline-btn');
  if (loadingEl) loadingEl.style.display = 'block';
  if (errorEl) { errorEl.style.display = 'none'; errorEl.textContent = ''; }
  if (btn) btn.disabled = true;
  if (refreshBtn) refreshBtn.disabled = true;

  // Hide outline area while regenerating
  const outlineArea = document.getElementById('qn-outline-area');
  if (outlineArea) outlineArea.style.display = 'none';

  const constraintHints = [];
  if (noMale) constraintHints.push('本故事无男性主角，请勿设置男主角');
  if (noFemale) constraintHints.push('本故事无女性主角，请勿设置女主角');

  const systemPrompt = `你是一位专业的长篇小说策划编辑，擅长根据简介规划完整的章节大纲。请严格按照要求输出JSON，不得输出任何其他内容。`;

  const userPrompt = `请根据以下小说信息，规划 ${totalChaps} 章的完整大纲。

小说名称：《${title}》
故事简介：${desc}
每章字数：约${wordsPerChap}字
${constraintHints.length > 0 ? '特殊要求：' + constraintHints.join('；') : ''}

要求：
1. 大纲要有完整的起承转合，情节有高潮有低谷，最后一章必须是结局
2. 每章标题要有意境，简述要具体（30-50字），明确该章发生的核心事件
3. 角色名、地名等设定要统一，前后呼应
4. 严格输出如下JSON格式，不得有任何多余内容：
{"chapters":[{"num":1,"title":"章节标题","brief":"该章核心剧情简述"},...]}`;

  try {
    const raw = await callChatAPI({
      model: S.settings.apiModel || 'gpt-4o',
      messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: userPrompt }],
      max_tokens: Math.min(Math.max(totalChaps * 120 + 500, 4000), 40000), // 修复：保证足够 token 容纳完整 JSON
      temperature: 0.85
    });

    // 修复：使用 safeParseJSON 容错解析（去除 markdown 代码块等噪音）
    const parsed = safeParseJSON(raw);
    let chapters = parsed.chapters;
    if (!Array.isArray(chapters) || chapters.length === 0) throw new Error('章节列表为空，请重试');

    // 修复：如果 AI 只返回了部分章节，用占位填满
    if (chapters.length < totalChaps) {
      for (let i = chapters.length + 1; i <= totalChaps; i++) {
        chapters.push({ num: i, title: `第${i}章`, brief: `（待续）` });
      }
    }

    quickNovelState.outlines = chapters.map(c => ({ num: c.num, title: c.title || `第${c.num}章`, brief: c.brief || '' }));

    if (loadingEl) loadingEl.style.display = 'none';
    renderQuickNovelOutline(refresh);

  } catch (err) {
    if (loadingEl) loadingEl.style.display = 'none';
    if (btn) btn.disabled = false;
    if (refreshBtn) refreshBtn.disabled = false;
    if (errorEl) { errorEl.textContent = '生成失败：' + err.message + '，请重试'; errorEl.style.display = 'block'; }
  }
}

function renderQuickNovelOutline(refresh) {
  const btn = document.getElementById('qn-gen-outline-btn');
  if (btn) { btn.disabled = false; btn.textContent = 'AI 规划章节大纲'; }

  // Replace bottom area of modal with outline view
  let outlineArea = document.getElementById('qn-outline-area');
  if (!outlineArea) {
    // Insert outline area before the last two buttons
    const genBtn = document.getElementById('qn-gen-outline-btn');
    if (!genBtn) return;
    outlineArea = document.createElement('div');
    outlineArea.id = 'qn-outline-area';
    genBtn.parentNode.insertBefore(outlineArea, genBtn);
  }

  const settings = quickNovelState.settings;
  const outlines = quickNovelState.outlines;

  outlineArea.style.display = 'block';
  outlineArea.innerHTML = `
    <div style="margin-top:12px;padding:10px;background:rgba(79,184,176,0.06);border-radius:10px;border:1px solid var(--border);">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
        <div style="font-size:13px;font-weight:700;color:var(--accent);">章节大纲（共${outlines.length}章）</div>
        <button id="qn-refresh-outline-btn" onclick="quickNovelGenOutline(true)" style="font-size:11px;padding:3px 10px;background:rgba(79,184,176,0.12);border:1px solid var(--primary);border-radius:20px;color:var(--accent);cursor:pointer;font-weight:600;">重新生成</button>
      </div>
      <div id="qn-outline-list" style="max-height:220px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;">
        ${outlines.map((ch, i) => `
          <div id="qn-ch-item-${i}" style="padding:7px 8px;background:rgba(255,255,255,0.7);border-radius:7px;border:1px solid rgba(79,184,176,0.15);">
            <div style="display:flex;align-items:flex-start;gap:6px;">
              <span style="font-size:10px;color:#fff;background:var(--primary);border-radius:4px;padding:1px 5px;flex-shrink:0;margin-top:1px;">第${ch.num}章</span>
              <div style="flex:1;min-width:0;">
                <div id="qn-ch-title-${i}" style="font-size:12px;font-weight:700;color:var(--text);">${escHtml(ch.title)}</div>
                <div id="qn-ch-brief-${i}" style="font-size:11px;color:var(--text2);margin-top:2px;line-height:1.5;">${escHtml(ch.brief)}</div>
              </div>
              <button onclick="quickNovelEditOutline(${i})" style="flex-shrink:0;font-size:11px;padding:2px 6px;background:transparent;border:1px solid var(--border);border-radius:5px;color:var(--text2);cursor:pointer;">✏️</button>
            </div>
          </div>
        `).join('')}
      </div>
      <div style="font-size:11px;color:var(--text2);margin-top:6px;padding-top:6px;border-top:1px dashed var(--border);">
        可点击编辑修改任意章节，或点击重新生成换一版大纲
      </div>
    </div>
    <button class="btn btn-primary full-width mt10" onclick="quickNovelStartWriting()" style="background:linear-gradient(135deg,#10b981,#059669);border:none;font-size:14px;font-weight:700;padding:12px;">
      开始创作第一章
    </button>
  `;
  // Hide the old gen button
  if (btn) btn.style.display = 'none';
}

function quickNovelEditOutline(idx) {
  const ch = quickNovelState.outlines[idx];
  if (!ch) return;
  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title" style="color:var(--accent);font-size:14px;">修改第 ${ch.num} 章大纲</div>
    <label style="font-size:12px;color:var(--accent);font-weight:600;">章节标题</label>
    <input id="edit-qn-title" class="input-field" value="${escHtml(ch.title)}" style="margin-top:4px;">
    <label style="font-size:12px;color:var(--accent);font-weight:600;margin-top:8px;display:block;">章节简述</label>
    <textarea id="edit-qn-brief" class="input-field" rows="4" style="margin-top:4px;">${escHtml(ch.brief)}</textarea>
    <button class="btn btn-primary full-width mt10" onclick="quickNovelSaveOutlineEdit(${idx})">保存修改</button>
    <button class="btn btn-secondary full-width mt6" onclick="closeModal()">取消</button>
  `);
}

function quickNovelSaveOutlineEdit(idx) {
  const newTitle = document.getElementById('edit-qn-title')?.value?.trim();
  const newBrief = document.getElementById('edit-qn-brief')?.value?.trim();
  if (!newTitle) { alert('标题不能为空'); return; }
  quickNovelState.outlines[idx].title = newTitle;
  quickNovelState.outlines[idx].brief = newBrief || '';
  closeModal();
  // Re-render quick create modal outline (reopen)
  // Actually we need to patch the DOM of the create modal
  const titleEl = document.getElementById(`qn-ch-title-\${idx}`);
  const briefEl = document.getElementById(`qn-ch-brief-\${idx}`);
  if (titleEl) titleEl.textContent = newTitle;
  if (briefEl) briefEl.textContent = newBrief || '';
}

async function quickNovelStartWriting() {
  const settings = quickNovelState.settings;
  const outlines = quickNovelState.outlines;
  if (!settings || !outlines || outlines.length === 0) { alert('大纲还未生成'); return; }

  closeModal();

  // Build chapter outline summary for use in prompts
  const outlineSummary = outlines.map(ch => `第${ch.num}章《${ch.title}》：${ch.brief}`).join('\n');

  const n = {
    id: 'novel_' + Date.now(),
    title: settings.title,
    cover: '创',
    desc: settings.desc,
    charIds: [], charId: null, charName: '',
    wbIds: settings.wbIds || [], wbId: (settings.wbIds && settings.wbIds[0]) || null,
    chapters: [],
    targetWords: settings.wordsPerChap,
    enableComments: settings.enableComments,
    writingStyle: settings.styleKey,
    quickMode: true,
    quickOutlines: outlines,
    quickOutlineSummary: outlineSummary,
    quickTotalChaps: outlines.length,
    quickNoMale: settings.noMale,
    quickNoFemale: settings.noFemale,
    recCharSettings: [],
    recWorldview: '',
    customCharSetting: '',
    customStorySetting: settings.desc
  };
  S.novels.push(n);
  saveNovels(S.novels);
  S.currentNovelId = n.id;
  renderNovel();

  const titleEl = document.getElementById('novel-reader-title');
  const subtitleEl = document.getElementById('novel-reader-subtitle');
  if (titleEl) titleEl.textContent = n.title;
  if (subtitleEl) subtitleEl.textContent = `快速创作 · ${outlines.length}章规划 · 0章已写`;
  renderNovelReader(n);
  showScreen('screen-novel-reader');

  // Auto-generate first chapter
  await quickNovelWriteChapter(n, 0);
}

async function quickNovelWriteChapter(n, chapterIdx) {
  if (!n.quickOutlines || chapterIdx >= n.quickOutlines.length) return;
  const outline = n.quickOutlines[chapterIdx];
  const wordCount = n.targetWords || 800;
  const chapterNum = chapterIdx + 1;

  // Show loading in the reader
  const wrap = document.getElementById('novel-reader-wrap');
  if (wrap) {
    const loadingDiv = document.createElement('div');
    loadingDiv.id = 'qn-write-loading';
    loadingDiv.style.cssText = 'text-align:center;padding:40px 20px;color:var(--accent);font-size:13px;';
    loadingDiv.innerHTML = `<div style="font-size:36px;margin-bottom:10px;"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div><div>AI 正在创作第 ${chapterNum} 章《${escHtml(outline.title)}》…</div>`;
    // Append or replace
    const existing = document.getElementById('qn-write-loading');
    if (existing) existing.replaceWith(loadingDiv);
    else wrap.appendChild(loadingDiv);
  }

  // 改用统一的 buildNovelContext（含扩大的前文窗口、状态摘要、节奏感知）
  const { usedPlotsBlock, lastChapFull, secondLastSnippet, paceHint } = buildNovelContext(n);
  const wbContext = getNovelWbContext(n);

  const constraintHints = [];
  if (n.quickNoMale) constraintHints.push('本故事无男性主角，严禁设置或出现男性主角');
  if (n.quickNoFemale) constraintHints.push('本故事无女性主角，严禁设置或出现女性主角');

  const _qnUserName = n.userProtagonistName || S.settings.userName || '主角';
  const systemPrompt = `你是一位经验丰富的长篇小说作家，正在按照完整大纲逐章创作小说《${n.title}》。${getNovelStylePrompt(n)}

【写作铁律】
- 禁止概括和总结式叙述，每个场景必须展开写
- 禁止模板化描写（如"她的眼睛明亮如星"这类套话），描写必须新鲜具体独特
- 必须包含：具体动作细节、个性化对话（口语化有个性）、环境氛围描写、适量心理活动
- 写得像真人写的，有呼吸感，有节奏的快慢，有留白
- 角色性格/行为模式必须严格符合角色卡，背景设定要自洽
- 正文中绝对不能出现"主角"二字，使用「${_qnUserName}」

${paceHint}
${wbContext ? `\n【世界书设定——必须严格遵守】\n${wbContext}\n以上设定是绝对准则，不得自行创造与之矛盾的内容。\n` : ''}
【完整章节大纲（必须严格遵守，不得脱离）】
${n.quickOutlineSummary}

【铁律】
- 当前章节内容必须严格按照大纲中该章的简述来写，不得跳章或自行改变剧情
- 已发生的剧情不得在本章重复；本章结尾留下悬念或钩子
- 角色姓名、人物关系必须与大纲保持一致，前后统一
- 用户主角名字是「${_qnUserName}」，正文中必须始终使用此名字，严禁出现"{{user}}"/"你"/"读者"/"主角"代替
- 严禁出现任何状态栏、属性面板、系统提示框等游戏类文本
${constraintHints.length > 0 ? '- ' + constraintHints.join('\n- ') : ''}

【格式要求】第一行"章节标题：XXX"（使用大纲中该章标题），之后直接写正文约${wordCount}字，以句号结尾。`;

  const userPrompt = `【小说】《${n.title}》
简介：${n.desc}

${usedPlotsBlock ? '【已发生的剧情——严禁重复（含章末状态）】\n' + usedPlotsBlock + '\n\n' : ''}${secondLastSnippet}${lastChapFull ? lastChapFull + '\n\n' : ''}【本章任务】
现在写第${chapterNum}章，大纲要求：
「${outline.brief}」

请严格按照大纲内容创作约${wordCount}字的第${chapterNum}章正文。`;

  try {
    // 修复：使用统一的 callChatAPI，正确处理流式/非流式、[DONE] 跳出等问题
    const text = await callChatAPI({
      model: S.settings.apiModel || 'gpt-4o',
      messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: userPrompt }],
      max_tokens: Math.min(Math.ceil(wordCount * 2.5) + 500, 30000),
      temperature: S.settings.temperature ?? 0.85
    });

    const titleMatch = text.match(/章节标题[：:]\s*(.+?)(?:\n|$)/);
    const chTitle = titleMatch ? titleMatch[1].trim() : outline.title;
    let chContent = text.replace(/章节标题[：:].+?(?:\n|$)/, '').trim();
    chContent = sanitizeNovelContent(chContent, n);

    if (!n.chapters) n.chapters = [];
    n.chapters.push({ title: chTitle, content: chContent, outline: outline.brief, ts: Date.now(), comments: [] });
    saveNovels(S.novels);

    const loadingDiv = document.getElementById('qn-write-loading');
    if (loadingDiv) loadingDiv.remove();

    renderNovelReader(n);
    const subtitleEl = document.getElementById('novel-reader-subtitle');
    if (subtitleEl) subtitleEl.textContent = `快速创作 · ${n.quickTotalChaps}章规划 · ${n.chapters.length}章已写`;

    const qnNewIdx = n.chapters.length - 1;
    if (n.enableComments && S.settings.apiKey) {
      setTimeout(() => generateChapterComments(qnNewIdx), 500);
    }
    // 改进②：异步生成章末状态摘要
    setTimeout(() => generateChapterStateSummary(n, qnNewIdx), 800);

    // Scroll to new chapter
    setTimeout(() => {
      const ch = document.getElementById(`novel-ch-${chapterNum - 1}`);
      if (ch) ch.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 200);

  } catch (err) {
    const loadingDiv = document.getElementById('qn-write-loading');
    if (loadingDiv) loadingDiv.remove();
    clog('error', '快速创作章节失败: ' + err.message);
    alert('创作失败：' + err.message);
  }
}

// 快速创作模式下，为章节生成区添加按大纲自动续写下一章的按钮
function quickNovelNextChapterBtn(n) {
  const nextIdx = (n.chapters || []).length;
  if (!n.quickMode || !n.quickOutlines || nextIdx >= n.quickOutlines.length) return '';
  const nextOutline = n.quickOutlines[nextIdx];
  return `<button class="novel-auto-btn" onclick="(async()=>{this.disabled=true;await quickNovelWriteChapter(S.novels.find(v=>v.id===S.currentNovelId),${nextIdx});this.disabled=false;})()" style="background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:none;">
    生成第${nextIdx+1}章《${escHtml(nextOutline.title)}》
  </button>`;
}

function openNovel(id) {
  S.currentNovelId = id;
  const n = S.novels.find(v => v.id === id);
  if (!n) return;
  const titleEl = document.getElementById('novel-reader-title');
  const subtitleEl = document.getElementById('novel-reader-subtitle');
  if (titleEl) titleEl.textContent = n.title;
  if (subtitleEl) {
    const chapCount = (n.chapters||[]).length;
    const chars = (n.charIds||[n.charId]).filter(Boolean).map(id=>getChar(id)?.name||'').filter(Boolean).join('、') || '';
    subtitleEl.textContent = `${chars ? chars + ' · ' : ''}${chapCount}章`;
  }
  renderNovelReader(n);
  showScreen('screen-novel-reader');
  // 有章节时直接进入阅读模式第一章，跳过编辑列表视图
  if ((n.chapters||[]).length > 0) {
    openReadingMode(0);
  }
}

function renderNovelReader(n) {
  const wrap = document.getElementById('novel-reader-wrap');
  if (!wrap) return;
  const chapters = n.chapters || [];
  let html = '';

  if (chapters.length === 0) {
    if (n.quickMode) {
      html = `<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 20px;text-align:center;">
        <div style="font-size:48px;margin-bottom:12px;"><svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="#059669" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div>
        <div style="font-size:16px;font-weight:800;color:#059669;margin-bottom:6px;">AI 快速创作</div>
        <div style="font-size:13px;color:#6b7280;line-height:1.7;margin-bottom:14px;">已规划 ${(n.quickOutlines||[]).length} 章大纲<br>点击下方按钮开始创作第一章</div>
        <button onclick="showQuickNovelOutlinePreview()" style="font-size:12px;padding:7px 16px;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);border-radius:20px;color:#059669;cursor:pointer;font-weight:600;">📋 查看章节大纲</button>
      </div>`;
    } else {
    html = `<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 20px;text-align:center;">
      <div style="font-size:56px;margin-bottom:16px;"><svg viewBox="0 0 24 24" width="52" height="52" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
      <div style="font-size:16px;font-weight:800;color:#6b2e08;margin-bottom:8px;">开始你的创作之旅</div>
      <div style="font-size:13px;color:#a08060;line-height:1.7;">输入第一章大纲，让AI帮你写出精彩正文<br>或直接点击「AI自动续写」</div>
    </div>`;
    }
  } else {
    html = chapters.map((ch, i) => {
      const body = escHtml(ch.content).replace(/\n\n/g,'</p><p>').replace(/\n/g,'<br>');
      const commentsHtml = (ch.comments || []).map(c => `
        <div class="novel-comment-item">
          <div class="novel-comment-avatar">${c.avatar ? `<img src="${c.avatar}">` : c.emoji || '人'}</div>
          <div class="novel-comment-content">
            <div class="novel-comment-name">${escHtml(c.name)}</div>
            ${c.quote ? `<div class="novel-comment-highlight">"${escHtml(c.quote)}"</div>` : ''}
            <div class="novel-comment-text">${escHtml(c.text)}</div>
            <div class="novel-comment-meta">${c.likes||0}人点赞 · ${formatTime(c.ts)}</div>
          </div>
        </div>`).join('');
      return `<div class="novel-chapter-jj" id="novel-ch-${i}">
        <div class="novel-chapter-header">
          <span class="novel-chapter-num-badge">第${i+1}章</span>
          <div class="novel-chapter-title-jj">${escHtml(ch.title)}</div>
          <button class="novel-chap-del-btn" onclick="deleteNovelChapter(${i})">删除</button>
        </div>
        ${ch.outline ? `<div class="novel-chapter-outline-tag" ontouchstart="outlineLongPressStart(event,${i})" ontouchend="outlineLongPressEnd()" ontouchmove="outlineLongPressMove(event)" oncontextmenu="copyOutline(${i});return false;" style="cursor:pointer;user-select:text;">📌 <b>本章大纲：</b>${escHtml(ch.outline)}</div>` : ''}
        <div class="novel-chapter-body"><p>${body}</p></div>
        <div class="novel-chapter-footer">
          <span class="novel-chapter-wordcount">${ch.content.length} 字</span>
          <button class="novel-read-btn" onclick="openReadingMode(${i})">阅读模式</button>
        </div>
        ${n.enableComments && commentsHtml ? `<div class="novel-comments-section"><div class="novel-comments-title">读者评论 (${(ch.comments||[]).length})</div>${commentsHtml}</div>` : ''}
        ${n.enableComments && (ch.comments||[]).length === 0 ? `<div style="padding:0 14px 12px;"><button onclick="generateChapterComments(${i})" style="font-size:11px;color:#8b4513;background:#fff8f3;border:1px solid #e8d5c4;border-radius:8px;padding:5px 12px;cursor:pointer;">💬 生成读者评论</button></div>` : ''}
      </div>`;
    }).join('');
  }

  // ── 续写区 ──
  const nextChapNum = chapters.length + 1;
  const usedPlotsDisplay = chapters.length > 0
    ? chapters.map((c, i) => `<span style="color:#8b4513;font-weight:600;">第${i+1}章：</span>${escHtml(c.outline || c.content.substring(0,40).replace(/\n/g,' ') + '…')}`).join('<br>')
    : '';

  // Quick mode: show next chapter button based on outline
  if (n.quickMode && n.quickOutlines) {
    const nextIdx = chapters.length;
    const allDone = nextIdx >= n.quickOutlines.length;
    if (!allDone) {
      const nextOutline = n.quickOutlines[nextIdx];
      html += `<div class="novel-chapter-generate" id="novel-gen-section" style="border-color:rgba(16,185,129,0.3);background:linear-gradient(135deg,rgba(16,185,129,0.08),rgba(255,255,255,0.9));">
        <div class="novel-gen-title" style="color:#059669;">快速创作模式 · 第${nextIdx+1}/${n.quickOutlines.length}章</div>
        <div style="padding:8px;background:rgba(16,185,129,0.07);border-radius:8px;border:1px solid rgba(16,185,129,0.2);margin-bottom:10px;">
          <div style="font-size:11px;color:#059669;font-weight:700;margin-bottom:3px;">本章大纲</div>
          <div style="font-size:12px;font-weight:700;color:var(--text);">《${escHtml(nextOutline.title)}》</div>
          <div style="font-size:11px;color:var(--text2);margin-top:2px;line-height:1.6;">${escHtml(nextOutline.brief)}</div>
        </div>
        <div class="novel-gen-btn-row">
          <button class="novel-auto-btn" id="novel-quick-write-btn" onclick="(async()=>{document.getElementById('novel-quick-write-btn').disabled=true;document.getElementById('novel-quick-loading').style.display='block';await quickNovelWriteChapter(S.novels.find(v=>v.id===S.currentNovelId),${nextIdx});document.getElementById('novel-quick-loading').style.display='none';})()" style="background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:none;flex:1;">
            生成第${nextIdx+1}章
          </button>
          <button class="novel-settings-btn" onclick="showNovelOptions()" title="小说设置">设置${(() => { const s = NOVEL_WRITING_STYLES[n.writingStyle||'warm'] || NOVEL_WRITING_STYLES.warm; return ""; })()} ⚙️</button>
        </div>
        <div id="novel-quick-loading" style="display:none;" class="novel-gen-loading">
          <div style="font-size:18px;margin-bottom:8px;"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
          <div style="font-weight:600;color:#059669;">AI正在创作第${nextIdx+1}章《${escHtml(nextOutline.title)}》…</div>
          <div class="loading-dots" style="margin-top:10px;"><span></span><span></span><span></span></div>
        </div>
      </div>`;
    } else {
      html += `<div class="novel-chapter-generate" id="novel-gen-section" style="text-align:center;border-color:rgba(16,185,129,0.3);">
        <div style="font-size:28px;margin-bottom:8px;"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#059669" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg></div>
        <div style="font-weight:700;color:#059669;font-size:14px;">全部章节已创作完成！</div>
        <div style="font-size:12px;color:var(--text2);margin-top:4px;">共 ${n.quickOutlines.length} 章 · 约 ${(n.chapters||[]).reduce((s,c)=>s+c.content.length,0)} 字</div>
        <button class="btn btn-secondary" style="margin-top:10px;font-size:12px;" onclick="exportNovel()">导出小说</button>
      </div>`;
    }
  } else {
  html += `<div class="novel-chapter-generate" id="novel-gen-section">
    <div class="novel-gen-title">续写第${nextChapNum}章</div>
    ${usedPlotsDisplay
      ? `<div class="novel-used-plots">已发生剧情（续写时自动回避）：<br>${usedPlotsDisplay}</div>`
      : `<div class="novel-gen-hint">填写本章大纲，或点「AI生成大纲」让AI先给出章节提案，再生成正文</div>`}
    <div style="position:relative;">
      <textarea id="novel-outline-input" rows="3"
        placeholder="${nextChapNum === 1 ? '第一章大纲：例如男主在书店偶遇女主，因一本书争执，留下了联系方式…' : '（可选）描述本章希望发生的情节方向，或点右上角让AI来构思…'}"
      ></textarea>
      <button onclick="aiGenerateChapterOutline()" title="让AI生成本章大纲提案" style="position:absolute;top:6px;right:6px;font-size:11px;background:linear-gradient(135deg,#c8a882,#8b4513);color:#fff;border:none;border-radius:6px;padding:3px 8px;cursor:pointer;">🤖 AI大纲</button>
    </div>
    <div id="novel-outline-loading" style="display:none;font-size:12px;color:#8b4513;padding:4px 0;text-align:center;">AI正在构思本章大纲…</div>
    <div class="novel-gen-btn-row">
      <button class="novel-gen-btn" id="novel-gen-btn" onclick="generateNovelChapterFromOutline()">✨ 按大纲生成</button>
      ${chapters.length > 0 ? `<button class="novel-auto-btn" id="novel-auto-btn" onclick="autoWriteNextChapter()">自动续写</button>` : ''}
      <button class="novel-settings-btn" onclick="showNovelOptions()" title="小说设置">设置${(() => { const s = NOVEL_WRITING_STYLES[n.writingStyle||'warm'] || NOVEL_WRITING_STYLES.warm; return ""; })()} ⚙️</button>
    </div>
    <div id="novel-gen-loading" style="display:none;" class="novel-gen-loading">
      <div style="font-size:18px;margin-bottom:8px;"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
      <div style="font-weight:600;">AI正在创作第${nextChapNum}章…</div>
      <div class="loading-dots" style="margin-top:10px;"><span></span><span></span><span></span></div>
      <div style="font-size:11px;color:#c8a882;margin-top:8px;">约${n.targetWords||800}字，正在分析前文剧情…</div>
    </div>
  </div>`;
  }

  wrap.innerHTML = html;
}

function showNovelOptions() {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n) return;

  const currentStyle = n.writingStyle || 'warm';
  const styleOptionsHtml = Object.entries(NOVEL_WRITING_STYLES).map(([key, s]) => `
    <div id="style-opt-${key}" onclick="selectNovelStyle('${key}')" style="
      display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;cursor:pointer;border:2px solid ${key===currentStyle?'var(--primary)':'transparent'};
      background:${key===currentStyle?'rgba(79,184,176,0.12)':'rgba(79,184,176,0.04)'};transition:all 0.15s;margin-bottom:4px;">
      <div style="flex:1;min-width:0;">
        <div style="font-size:13px;font-weight:700;color:var(--text);">${s.label}</div>
        <div style="font-size:11px;color:var(--text2);margin-top:1px;">${s.desc}</div>
      </div>
      ${key===currentStyle?'<span style="color:var(--primary);font-size:16px;font-weight:700;">✓</span>':''}
    </div>`).join('');

  const currentWbIds = n.wbIds || (n.wbId ? [n.wbId] : []);
  const wbCheckboxesHtml = S.worldbooks.length > 0
    ? S.worldbooks.map(wb => `
        <label style="display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:8px;cursor:pointer;background:${currentWbIds.includes(wb.id)?'rgba(79,184,176,0.1)':'transparent'};border:1px solid ${currentWbIds.includes(wb.id)?'rgba(79,184,176,0.35)':'transparent'};margin-bottom:3px;transition:all 0.15s;" id="wb-lbl-${wb.id}">
          <input type="checkbox" class="novel-wb-check" value="${wb.id}" ${currentWbIds.includes(wb.id)?'checked':''} style="accent-color:var(--primary);" onchange="(function(el){const lbl=document.getElementById('wb-lbl-${wb.id}');if(el.checked){lbl.style.background='rgba(79,184,176,0.1)';lbl.style.borderColor='rgba(79,184,176,0.35)';}else{lbl.style.background='transparent';lbl.style.borderColor='transparent';}})(this)">
          <div style="flex:1;min-width:0;">
            <div style="font-size:12px;font-weight:600;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(wb.name)}</div>
            <div style="font-size:10px;color:var(--text2);">${(wb.entries||[]).length} 个词条</div>
          </div>
        </label>`).join('')
    : '<div style="font-size:12px;color:var(--text2);padding:8px;">暂无世界书，请先在「世界书」应用中创建</div>';

  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title" style="color:var(--accent);">小说设置</div>
    
    <label style="font-size:12px;color:var(--accent);font-weight:600;">AI写作文风</label>
    <div style="font-size:11px;color:var(--text2);margin:3px 0 8px;">选择后，AI生成每章内容时将遵循对应文风</div>
    <div style="max-height:160px;overflow-y:auto;padding:2px;">${styleOptionsHtml}</div>
    
    <div style="margin:10px 0;border-top:1px solid var(--border);"></div>
    <label style="font-size:12px;color:var(--accent);font-weight:600;">📖 绑定世界书</label>
    <div style="font-size:11px;color:var(--text2);margin:3px 0 8px;">AI生成内容时将严格遵循所选世界书的设定</div>
    <div style="max-height:130px;overflow-y:auto;padding:2px;">${wbCheckboxesHtml}</div>

    <div style="margin:10px 0;border-top:1px solid var(--border);"></div>
    <label style="font-size:12px;color:var(--accent);font-weight:600;">每章目标字数</label>
    <select id="novel-word-count" class="input-field" style="margin:4px 0 6px;" onchange="updateNovelTokenHint(this.value)">
      <option value="500" ${(n.targetWords||800)==500?'selected':''}>约500字（短篇）</option>
      <option value="800" ${(n.targetWords||800)==800?'selected':''}>约800字（标准）</option>
      <option value="1200" ${(n.targetWords||800)==1200?'selected':''}>约1200字（中篇）</option>
      <option value="2000" ${(n.targetWords||800)==2000?'selected':''}>约2000字（长篇）</option>
      <option value="3000" ${(n.targetWords||800)==3000?'selected':''}>约3000字（超长篇）</option>
      <option value="5000" ${(n.targetWords||800)==5000?'selected':''}>约5000字（巨篇）</option>
      <option value="8000" ${(n.targetWords||800)==8000?'selected':''}>约8000字（史诗篇）</option>
      <option value="10000" ${(n.targetWords||800)==10000?'selected':''}>约10000字（超史诗篇）</option>
    </select>
    <div id="novel-token-hint" style="font-size:11px;color:var(--text2);background:rgba(79,184,176,0.08);border:1px solid var(--border);border-radius:5px;padding:5px 8px;margin-bottom:8px;">
      预计每章消耗约 <strong id="novel-token-count">${Math.ceil((n.targetWords||800)*1.5)+750}</strong> tokens（含上下文）
    </div>
    <label style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--text);padding:8px 0;border-bottom:1px solid var(--border);">
      <input type="checkbox" id="novel-comments-toggle" ${n.enableComments?'checked':''} style="accent-color:var(--primary);">
      <span>开启NPC读者评论（番茄小说风格）</span>
    </label>
    <div style="font-size:11px;color:#aaa;margin-bottom:10px;">AI会扮演普通读者对章节内容发表评论，可能会引用原文片段</div>
    <button class="btn btn-primary full-width mt8" onclick="saveNovelOptions()">保存设置</button>
    <div style="margin:10px 0;border-top:1px solid var(--border);"></div>
    <button class="btn full-width" style="background:linear-gradient(135deg,#6ba3c8,#1a5c8b);border:none;color:#fff;" onclick="closeModal();exportNovel()">导出小说</button>
    <div style="margin:6px 0;border-top:1px solid var(--border);"></div>
    <button class="btn btn-danger full-width" onclick="deleteNovel()">删除此小说</button>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">取消</button>
  `);
  // Store selected style temporarily
  window._novelStyleDraft = currentStyle;
}

function selectNovelStyle(key) {
  window._novelStyleDraft = key;
  // Update UI highlight
  Object.keys(NOVEL_WRITING_STYLES).forEach(k => {
    const el = document.getElementById('style-opt-' + k);
    if (!el) return;
    const isActive = k === key;
    el.style.borderColor = isActive ? 'var(--primary)' : 'transparent';
    el.style.background = isActive ? 'rgba(79,184,176,0.12)' : 'rgba(79,184,176,0.04)';
    const s = NOVEL_WRITING_STYLES[k];
    el.innerHTML = `
      <div style="flex:1;min-width:0;">
        <div style="font-size:13px;font-weight:700;color:var(--text);">${s.label}</div>
        <div style="font-size:11px;color:var(--text2);margin-top:1px;">${s.desc}</div>
      </div>
      ${isActive ? '<span style="color:var(--primary);font-size:16px;font-weight:700;">✓</span>' : ''}
    `;
    el.onclick = () => selectNovelStyle(k);
  });
}

function saveNovelOptions() {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n) return;
  n.targetWords = parseInt(document.getElementById('novel-word-count')?.value) || 800;
  n.enableComments = document.getElementById('novel-comments-toggle')?.checked || false;
  if (window._novelStyleDraft) n.writingStyle = window._novelStyleDraft;
  // Save worldbook bindings (scope to modal sheet to avoid conflicts)
  const modalSheet = document.querySelector('.modal-sheet');
  const wbCheckEls = modalSheet ? modalSheet.querySelectorAll('.novel-wb-check:checked') : document.querySelectorAll('.novel-wb-check:checked');
  n.wbIds = Array.from(wbCheckEls).map(el => el.value);
  saveNovels(S.novels);
  closeModal();
  renderNovelReader(n);
  const styleName = NOVEL_WRITING_STYLES[n.writingStyle || 'warm']?.label || '默认';
  const wbNames = (n.wbIds||[]).map(id => { const wb = S.worldbooks.find(w=>w.id===id); return wb ? wb.name : ''; }).filter(Boolean);
  clog('info', `小说设置已保存: ${n.title} | 文风: ${styleName}${wbNames.length ? ' | 世界书: ' + wbNames.join('、') : ''}`);
  if (wbNames.length) showToast(`已绑定世界书：${wbNames.join('、')}`);
}

function updateNovelTokenHint(wordCount) {
  const el = document.getElementById('novel-token-count');
  if (el) el.textContent = Math.ceil(parseInt(wordCount) * 1.5) + 750;
}

function deleteNovel() {
  if (!confirm('确认删除此小说？此操作不可恢复。')) return;
  S.novels = S.novels.filter(n => n.id !== S.currentNovelId);
  saveNovels(S.novels);
  closeModal();
  goBack('screen-novel');
  renderNovel();
}

function deleteNovelChapter(idx) {
  if (!confirm(`确认删除第${idx+1}章？`)) return;
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n) return;
  n.chapters.splice(idx, 1);
  saveNovels(S.novels);
  renderNovelReader(n);
}

function toggleNovelReadMenu() {
  const menu = document.getElementById('novel-read-menu');
  if (!menu) return;
  menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
  // Close on outside click
  if (menu.style.display === 'block') {
    setTimeout(() => {
      const close = (e) => {
        if (!menu.contains(e.target) && e.target.id !== 'novel-read-menu-btn') {
          menu.style.display = 'none';
          document.removeEventListener('click', close);
        }
      };
      document.addEventListener('click', close);
    }, 10);
  }
}

function deleteCurrentReadingChapter() {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n) return;
  const idx = novelReadingState.chapterIdx;
  if (idx === undefined || idx < 0) return;
  if (!confirm(`确认删除第${idx+1}章？`)) return;
  n.chapters.splice(idx, 1);
  saveNovels(S.novels);
  showToast('章节已删除');
  closeReadingMode();
  renderNovelReader(n);
}

function copyCurrentChapterOutline() {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n) return;
  const idx = novelReadingState.chapterIdx;
  if (idx === undefined || idx < 0 || !n.chapters[idx]) return;
  const text = n.chapters[idx].outline || n.chapters[idx].title || '';
  if (!text) { showToast('该章节暂无大纲'); return; }
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast('大纲已复制')).catch(() => prompt('复制内容：', text));
  } else {
    prompt('复制以下内容：', text);
  }
}


let _outlineLongPressTimer = null;
let _outlineLongPressPos = null;
function outlineLongPressStart(e, chIdx) {
  const t = e.touches ? e.touches[0] : e;
  _outlineLongPressPos = { x: t.clientX, y: t.clientY };
  clearTimeout(_outlineLongPressTimer);
  _outlineLongPressTimer = setTimeout(() => {
    _outlineLongPressTimer = null;
    copyOutline(chIdx);
  }, 600);
}
function outlineLongPressEnd() {
  clearTimeout(_outlineLongPressTimer);
  _outlineLongPressTimer = null;
}
function outlineLongPressMove(e) {
  if (!_outlineLongPressTimer || !_outlineLongPressPos) return;
  const t = e.touches ? e.touches[0] : e;
  if (Math.abs(t.clientX - _outlineLongPressPos.x) > 10 || Math.abs(t.clientY - _outlineLongPressPos.y) > 10) {
    clearTimeout(_outlineLongPressTimer);
    _outlineLongPressTimer = null;
  }
}
function copyOutline(chIdx) {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n || !n.chapters[chIdx]) return;
  const text = n.chapters[chIdx].outline || '';
  if (!text) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast('大纲已复制')).catch(() => prompt('复制以下内容：', text));
  } else {
    prompt('复制以下内容：', text);
  }
}

// ══════════════════════════════════════════════════════
//  🪄  自动续写（无需大纲，AI自行推进剧情）
// ══════════════════════════════════════════════════════
async function autoWriteNextChapter() {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n) return;
  if (!S.settings.apiUrl || !S.settings.apiKey) { alert('请先在设置中配置API'); return; }
  if (!n.chapters || n.chapters.length === 0) { alert('请先生成第一章（需要提供大纲）'); return; }

  // Lock UI
  const genSection = document.getElementById('novel-gen-section');
  const loadingEl = document.getElementById('novel-gen-loading');
  const allBtns = genSection?.querySelectorAll('button');
  if (loadingEl) loadingEl.style.display = 'block';
  allBtns?.forEach(b => b.disabled = true);

  const wordCount = n.targetWords || 800;
  const { charContext, wbContext, customCharCtx, customStoryCtx,
          usedPlotsBlock, lastChapFull, secondLastSnippet, paceHint, chapterNum } = buildNovelContext(n);

  const _autoUserName = n.userProtagonistName || S.settings.userName || '主角';
  const systemPrompt = `你是一位经验丰富的长篇小说作家。用户没有提供新章节大纲，你需要根据前文自行决定第${chapterNum}章的剧情走向，自然地推进故事。${getNovelStylePrompt(n)}
${getNovelUserInstruction(n)}

【写作铁律】
- 禁止概括和总结式叙述，每个场景必须展开写
- 禁止模板化描写，所有描写必须新鲜具体
- 必须包含：具体动作细节、个性化对话（口语化有角色特色）、环境氛围、适量心理活动
- 写得像真人写的，有节奏感、有留白、有细节突然放大
- 角色性格/行为必须符合角色卡设定，背景设定要自洽
- 正文中绝对禁止出现"主角"二字，使用「${_autoUserName}」
- 严禁出现状态栏、属性面板、系统提示框等游戏类文本

${paceHint}

【铁律】已发生剧情中的所有情节节点本章一律不得重复；剧情要有起伏，不能平铺直叙；本章结尾必须留下一个悬念或钩子，让读者想继续看下去。

【格式要求】
1. 第一行：章节标题：XXX（取一个有意境的标题）
2. 之后直接写正文，约${wordCount}字
3. 必须以完整句子结尾（句号结束）`;

  const userContent = `【小说】《${n.title}》
${n.desc ? `简介：${n.desc}` : ''}
${charContext ? `\n【关联角色设定】\n${charContext}` : ''}
${customCharCtx ? `\n【人物设定】\n${customCharCtx}` : ''}
${wbContext ? `\n${wbContext}` : ''}
${customStoryCtx ? `\n【故事/世界观设定】\n${customStoryCtx}` : ''}

【已发生的剧情——严禁重复（含章末状态摘要）】
${usedPlotsBlock}

【前文内容】
${secondLastSnippet}${lastChapFull}

请自行决定第${chapterNum}章的情节走向，续写约${wordCount}字。`;

  try {
    const baseUrl = S.settings.apiUrl.replace(/\/+$/, '').replace(/\/v1$/, '');
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
      body: JSON.stringify({
        model: S.settings.apiModel || 'gpt-4o',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userContent }
        ],
        max_tokens: Math.min(Math.ceil(wordCount * 2.5) + 500, 30000),
        temperature: S.settings.temperature ?? 0.92
      })
    });
    const data = await resp.json();
    if (data.error) throw new Error(data.error.message || 'API错误');
    const text = data.choices?.[0]?.message?.content?.trim() || '';
    if (!text) {
      const reason = data.choices?.[0]?.finish_reason;
      throw new Error(reason ? 'AI未返回内容（finish_reason: ' + reason + '）' : 'AI未返回内容，请检查API配置');
    }

    const titleMatch = text.match(/章节标题[：:]\s*(.+?)(?:\n|$)/);
    const chTitle = titleMatch ? titleMatch[1].trim() : `第${chapterNum}章`;
    let chContent = text.replace(/章节标题[：:].+?(?:\n|$)/, '').trim();
    chContent = sanitizeNovelContent(chContent, n);

    if (!n.chapters) n.chapters = [];
    n.chapters.push({ title: chTitle, content: chContent, outline: '（AI自动续写）', ts: Date.now(), comments: [] });
    saveNovels(S.novels);
    renderNovelReader(n);

    const newChapIdx = n.chapters.length - 1;
    if (n.enableComments && S.settings.apiKey) {
      setTimeout(() => generateChapterComments(newChapIdx), 500);
    }
    // 改进②：异步生成章末状态摘要，不阻塞主流程
    setTimeout(() => generateChapterStateSummary(n, newChapIdx), 800);
    clog('info', `自动续写完成: 《${chTitle}》 ${chContent.length}字`);
    setTimeout(() => {
      const ch = document.getElementById(`novel-ch-${chapterNum-1}`);
      if (ch) ch.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 200);
  } catch(err) {
    if (loadingEl) loadingEl.style.display = 'none';
    allBtns?.forEach(b => b.disabled = false);
    alert('自动续写失败: ' + err.message);
    clog('error', '自动续写失败: ' + err.message);
  }
}

// ══════════════════════════════════════════════════════
//  📖  翻页阅读模式
// ══════════════════════════════════════════════════════
let novelReadingState = { chapterIdx: 0, flipMode: 'slide', bg: '#f2e8d8' };

function openReadingMode(startIdx) {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n || !n.chapters || n.chapters.length === 0) return;
  novelReadingState.chapterIdx = startIdx || 0;

  const overlay = document.getElementById('novel-reading-overlay');
  const titleEl = document.getElementById('novel-rt-title');
  if (titleEl) titleEl.textContent = n.title;
  overlay.classList.add('active');

  renderNovelPage(novelReadingState.chapterIdx);
  updateNovelNavBar();
  initNovelSwipe();
}

function closeReadingMode() {
  const overlay = document.getElementById('novel-reading-overlay');
  overlay.classList.remove('active');
  const settings = document.getElementById('novel-read-settings');
  if (settings) settings.classList.remove('open');
  // Return to the novel main screen (book shelf), not screen-novel-reader
  // which is an intermediate state the user doesn't need to return to
  showScreen('screen-novel');
  renderNovel();
}

function renderNovelPage(idx) {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n) return;
  const ch = n.chapters[idx];
  if (!ch) return;
  const page = document.getElementById('novel-page-current');
  if (!page) return;
  page.style.setProperty('--novel-bg', novelReadingState.bg);
  page.style.background = novelReadingState.bg;
  const isNight = novelReadingState.bg === '#1a2a1a';
  const textColor = isNight ? '#c8e0a8' : '#2d1a0e';
  const body = escHtml(ch.content).replace(/\n\n/g,'</p><p>').replace(/\n/g,'<br>');
  const aiEditBadge = ch.lastEditTs ? `<div style="text-align:center;margin-bottom:10px;"><span style="font-size:9px;padding:2px 8px;border-radius:10px;background:rgba(200,168,130,0.18);color:${isNight?'rgba(200,224,168,0.5)':'#c8a882'};border:1px solid rgba(200,168,130,0.3);">✨ AI已修改</span></div>` : '';
  const refreshBtn = document.getElementById('novel-refresh-btn');
  if (refreshBtn) refreshBtn.style.display = n.quickMode ? 'inline-block' : 'none';

  page.innerHTML = `
    <div class="novel-page-chap-num" style="color:${isNight?'rgba(200,224,168,0.5)':'#c8a882'}">— 第${idx+1}章 —</div>
    <div class="novel-page-chap-title" style="color:${isNight?'#e8d5a8':''}">${escHtml(ch.title)}</div>
    ${aiEditBadge}
    <div class="novel-page-body" style="color:${textColor}"><p>${body}</p></div>
    <div class="novel-page-end-hint" style="color:${isNight?'rgba(200,224,168,0.4)':'#c8a882'}">— 本章终 —</div>
  `;
  page.scrollTop = 0;
}

function novelPageTurn(dir) {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n) return;
  const cur = novelReadingState.chapterIdx;

  // 在最后一章点「下一章/续写」→ 弹出续写面板
  if (dir > 0 && cur >= n.chapters.length - 1) {
    openNovelWritePanel();
    return;
  }

  const newIdx = cur + dir;
  if (newIdx < 0) return;

  const viewport = document.getElementById('novel-page-viewport');
  const oldPage = document.getElementById('novel-page-current');

  // Create new page element
  const newPage = document.createElement('div');
  newPage.className = 'novel-page';
  newPage.id = 'novel-page-incoming';
  newPage.style.background = novelReadingState.bg;
  const isNight = novelReadingState.bg === '#1a2a1a';
  const textColor = isNight ? '#c8e0a8' : '#2d1a0e';
  const ch = n.chapters[newIdx];
  const body = escHtml(ch.content).replace(/\n\n/g,'</p><p>').replace(/\n/g,'<br>');
  const aiEditBadge2 = ch.lastEditTs ? `<div style="text-align:center;margin-bottom:10px;"><span style="font-size:9px;padding:2px 8px;border-radius:10px;background:rgba(200,168,130,0.18);color:${isNight?'rgba(200,224,168,0.5)':'#c8a882'};border:1px solid rgba(200,168,130,0.3);">✨ AI已修改</span></div>` : '';
  newPage.innerHTML = `
    <div class="novel-page-chap-num" style="color:${isNight?'rgba(200,224,168,0.5)':'#c8a882'}">— 第${newIdx+1}章 —</div>
    <div class="novel-page-chap-title" style="color:${isNight?'#e8d5a8':''}">${escHtml(ch.title)}</div>
    ${aiEditBadge2}
    <div class="novel-page-body" style="color:${textColor}"><p>${body}</p></div>
    <div class="novel-page-end-hint" style="color:${isNight?'rgba(200,224,168,0.4)':'#c8a882'}">— 本章终 —</div>
  `;
  viewport.appendChild(newPage);

  const mode = novelReadingState.flipMode;
  const forward = dir > 0;

  // Apply animations
  if (mode === 'slide') {
    oldPage.className = 'novel-page ' + (forward ? 'page-exit-to-left' : 'page-exit-to-right');
    newPage.className = 'novel-page ' + (forward ? 'page-enter-from-right' : 'page-enter-from-left');
  } else if (mode === 'vertical') {
    oldPage.className = 'novel-page ' + (forward ? 'page-exit-to-top' : 'page-exit-to-bottom');
    newPage.className = 'novel-page ' + (forward ? 'page-enter-from-bottom' : 'page-enter-from-top');
  } else if (mode === 'overlay') {
    // New page slides over old, old stays
    newPage.className = 'novel-page ' + (forward ? 'page-enter-overlay-right' : 'page-enter-overlay-left');
    newPage.style.zIndex = 2;
    oldPage.style.zIndex = 1;
  } else if (mode === 'curl') {
    oldPage.className = 'novel-page ' + (forward ? 'page-curl-exit' : 'page-curl-exit-back');
    newPage.className = 'novel-page ' + (forward ? 'page-curl-enter' : 'page-curl-enter-back');
    newPage.style.zIndex = forward ? 1 : 2;
    oldPage.style.zIndex = forward ? 2 : 1;
  }

  novelReadingState.chapterIdx = newIdx;
  const dur = mode === 'curl' ? 460 : 340;

  setTimeout(() => {
    oldPage.remove();
    newPage.id = 'novel-page-current';
    newPage.className = 'novel-page';
    newPage.style.zIndex = '';
    updateNovelNavBar();
  }, dur);
}

function updateNovelNavBar() {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n) return;
  const total = n.chapters.length;
  const cur = novelReadingState.chapterIdx;
  const infoEl = document.getElementById('novel-page-info');
  const prevBtn = document.getElementById('novel-prev-btn');
  const nextBtn = document.getElementById('novel-next-btn');
  if (infoEl) infoEl.textContent = `${cur+1} / ${total} 章`;
  if (prevBtn) prevBtn.disabled = cur <= 0;
  if (nextBtn) {
    const isLast = cur >= total - 1;
    nextBtn.disabled = false; // 末章也可点，触发续写面板
    nextBtn.textContent = isLast ? '续写' : '下一章 ▶';
    nextBtn.style.background = isLast ? 'linear-gradient(135deg,rgba(139,58,10,0.6),rgba(91,69,212,0.5))' : '';
  }
}

// ── 阅读模式内续写面板 ──────────────────────────────────────
function openNovelWritePanel() {
  const settings = document.getElementById('novel-read-settings');
  if (settings) settings.classList.remove('open');
  const outline = document.getElementById('nwp-outline');
  if (outline) outline.value = '';
  const loading = document.getElementById('nwp-loading');
  if (loading) loading.style.display = 'none';
  const genBtn = document.getElementById('nwp-gen-btn');
  const autoBtn = document.getElementById('nwp-auto-btn');
  if (genBtn) genBtn.disabled = false;
  if (autoBtn) autoBtn.disabled = false;
  const panel = document.getElementById('novel-write-panel');
  if (panel) panel.classList.add('open');
  setTimeout(() => { if (outline) outline.focus(); }, 350);
}

function closeNovelWritePanel() {
  const panel = document.getElementById('novel-write-panel');
  if (panel) panel.classList.remove('open');
}

function _nwpOnSuccess(newChapIdx) {
  closeNovelWritePanel();
  const n = S.novels.find(v => v.id === S.currentNovelId);
  const subtitleEl = document.getElementById('novel-reader-subtitle');
  if (subtitleEl && n) {
    const chapCount = n.chapters.length;
    const chars = (n.charIds||[n.charId]).filter(Boolean).map(id=>getChar(id)?.name||'').filter(Boolean).join('、') || '';
    subtitleEl.textContent = `${chars ? chars + ' · ' : ''}${chapCount}章`;
  }
  setTimeout(() => {
    renderNovelPage(newChapIdx);
    novelReadingState.chapterIdx = newChapIdx;
    updateNovelNavBar();
  }, 120);
}

async function nwpGenerate() {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n) return;
  if (!S.settings.apiUrl || !S.settings.apiKey) { alert('请先在设置中配置API'); return; }
  const outline = document.getElementById('nwp-outline')?.value?.trim();
  if (!outline) { nwpAutoWrite(); return; }

  const genBtn = document.getElementById('nwp-gen-btn');
  const autoBtn = document.getElementById('nwp-auto-btn');
  const loading = document.getElementById('nwp-loading');
  if (genBtn) genBtn.disabled = true;
  if (autoBtn) autoBtn.disabled = true;
  if (loading) loading.style.display = 'block';

  const wordCount = n.targetWords || 800;
  const { charContext, wbContext, customCharCtx, customStoryCtx,
          usedPlotsBlock, lastChapFull, secondLastSnippet, paceHint, chapterNum } = buildNovelContext(n);

  try {
    const baseUrl = S.settings.apiUrl.replace(/\/+$/,'').replace(/\/v1$/,'');
    const _nwpUserName = n.userProtagonistName || S.settings.userName || '主角';
    const _nwpRules = `【写作铁律】禁止概括和模板化描写；必须包含具体动作细节、个性化对话、环境描写、适量心理活动；写得像真人，有节奏感有留白；角色设定须严格遵守；正文禁止出现"主角"，使用「${_nwpUserName}」。`;
    const resp = await fetch(baseUrl+'/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${S.settings.apiKey}`},body:JSON.stringify({model:S.settings.apiModel||'gpt-4o',messages:[{role:'system',content:`你是一位经验丰富的长篇小说作家，正在续写一部多章节小说。${getNovelStylePrompt(n)}\n${getNovelUserInstruction(n)}\n${_nwpRules}\n${paceHint}\n【铁律】已发生剧情中的所有情节节点本章一律不得重复；本章结尾必须留下悬念或钩子。\n【格式】第一行"章节标题：XXX"，之后直接写约${wordCount}字正文，以句号结尾。`},{role:'user',content:`【小说】《${n.title}》${n.desc?`\n简介：${n.desc}`:''}\n${charContext?`\n【角色设定】\n${charContext}`:''}\n${customCharCtx?`\n【人物设定】\n${customCharCtx}`:''}\n${wbContext?`\n${wbContext}`:''}\n${customStoryCtx?`\n【故事背景】\n${customStoryCtx}`:''}\n【已发生的剧情——严禁重复（含章末状态）】\n${usedPlotsBlock}\n【前文内容】\n${secondLastSnippet}${lastChapFull}\n【本章任务】写第${chapterNum}章，用户大纲：「${outline}」\n请从上文结束状态出发向前推进，创作约${wordCount}字正文。大纲中提到的每一个人名必须在正文中原样保留。`}],max_tokens:Math.ceil(wordCount*2.5)+500,temperature:S.settings.temperature??0.85})});
    const data = await resp.json();
    const text = data.choices?.[0]?.message?.content?.trim()||'';
    if (!text) throw new Error('AI未返回内容');
    const titleMatch = text.match(/章节标题[：:]\s*(.+?)(?:\n|$)/);
    const chTitle = titleMatch?titleMatch[1].trim():`第${chapterNum}章`;
    let chContent = text.replace(/章节标题[：:].+?(?:\n|$)/,'').trim();
    chContent = sanitizeNovelContent(chContent, n);
    n.chapters.push({title:chTitle,content:chContent,outline:outline,ts:Date.now(),comments:[]});
    saveNovels(S.novels);
    renderNovelReader(n);
    const nwpNewIdx = n.chapters.length-1;
    if(n.enableComments&&S.settings.apiKey)setTimeout(()=>generateChapterComments(nwpNewIdx),500);
    setTimeout(()=>generateChapterStateSummary(n,nwpNewIdx),800);
    clog('info',`阅读模式续写: 《${chTitle}》 ${chContent.length}字`);
    _nwpOnSuccess(n.chapters.length-1);
  } catch(err) {
    if(loading)loading.style.display='none';
    if(genBtn)genBtn.disabled=false;
    if(autoBtn)autoBtn.disabled=false;
    alert('生成失败: '+err.message);
  }
}

async function nwpAutoWrite() {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n) return;
  if (!S.settings.apiUrl || !S.settings.apiKey) { alert('请先在设置中配置API'); return; }

  const genBtn = document.getElementById('nwp-gen-btn');
  const autoBtn = document.getElementById('nwp-auto-btn');
  const loading = document.getElementById('nwp-loading');
  if (genBtn) genBtn.disabled = true;
  if (autoBtn) autoBtn.disabled = true;
  if (loading) loading.style.display = 'block';

  const wordCount = n.targetWords || 800;
  const { charContext, wbContext, customCharCtx, customStoryCtx,
          usedPlotsBlock, lastChapFull, secondLastSnippet, paceHint, chapterNum } = buildNovelContext(n);

  try {
    const baseUrl = S.settings.apiUrl.replace(/\/+$/,'').replace(/\/v1$/,'');
    const _nwpAutoUserName = n.userProtagonistName || S.settings.userName || '主角';
    const _nwpAutoRules = `【写作铁律】禁止概括和模板化描写；必须包含具体动作细节、个性化对话、环境描写、适量心理活动；写得像真人，有节奏感有留白；角色设定须严格遵守；正文禁止出现"主角"，使用「${_nwpAutoUserName}」。`;
    const resp = await fetch(baseUrl+'/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${S.settings.apiKey}`},body:JSON.stringify({model:S.settings.apiModel||'gpt-4o',messages:[{role:'system',content:`你是一位经验丰富的长篇小说作家。用户没有提供新章节大纲，你需要根据前文自行决定第${chapterNum}章的剧情走向，自然地推进故事。${getNovelStylePrompt(n)}\n${getNovelUserInstruction(n)}\n${_nwpAutoRules}\n${paceHint}\n【铁律】已发生剧情中的所有情节节点本章一律不得重复；本章结尾必须留下悬念或钩子。\n【格式】第一行"章节标题：XXX"，之后写约${wordCount}字正文，以句号结尾。`},{role:'user',content:`【小说】《${n.title}》${n.desc?`\n简介：${n.desc}`:''}\n${charContext?`\n【角色设定】\n${charContext}`:''}\n${customCharCtx?`\n【人物设定】\n${customCharCtx}`:''}\n${wbContext?`\n${wbContext}`:''}\n${customStoryCtx?`\n【故事背景】\n${customStoryCtx}`:''}\n【已发生的剧情——严禁重复（含章末状态）】\n${usedPlotsBlock}\n【前文内容】\n${secondLastSnippet}${lastChapFull}\n请自行决定第${chapterNum}章的情节走向，续写约${wordCount}字。`}],max_tokens:Math.ceil(wordCount*2.5)+500,temperature:S.settings.temperature??0.92})});
    const data = await resp.json();
    const text = data.choices?.[0]?.message?.content?.trim()||'';
    if (!text) throw new Error('AI未返回内容');
    const titleMatch = text.match(/章节标题[：:]\s*(.+?)(?:\n|$)/);
    const chTitle = titleMatch?titleMatch[1].trim():`第${chapterNum}章`;
    let chContent = text.replace(/章节标题[：:].+?(?:\n|$)/,'').trim();
    chContent = sanitizeNovelContent(chContent, n);
    n.chapters.push({title:chTitle,content:chContent,outline:'（AI自动续写）',ts:Date.now(),comments:[]});
    saveNovels(S.novels);
    renderNovelReader(n);
    const nwpAutoNewIdx = n.chapters.length-1;
    if(n.enableComments&&S.settings.apiKey)setTimeout(()=>generateChapterComments(nwpAutoNewIdx),500);
    setTimeout(()=>generateChapterStateSummary(n,nwpAutoNewIdx),800);
    clog('info',`阅读模式自动续写: 《${chTitle}》 ${chContent.length}字`);
    _nwpOnSuccess(n.chapters.length-1);
  } catch(err) {
    if(loading)loading.style.display='none';
    if(genBtn)genBtn.disabled=false;
    if(autoBtn)autoBtn.disabled=false;
    alert('自动续写失败: '+err.message);
  }
}

function showChapterList() {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n || !n.chapters || n.chapters.length === 0) return;
  const cur = novelReadingState.chapterIdx;
  const listHtml = n.chapters.map((ch, i) => `
    <div onclick="jumpToChapter(${i})" style="
      display:flex;align-items:center;gap:10px;padding:10px 14px;cursor:pointer;
      border-bottom:1px solid rgba(255,255,255,0.07);
      background:${i === cur ? 'rgba(200,168,130,0.22)' : 'transparent'};
      transition:background 0.15s;
    " onmouseover="this.style.background='rgba(200,168,130,0.15)'" onmouseout="this.style.background='${i === cur ? 'rgba(200,168,130,0.22)' : 'transparent'}'">
      <span style="font-size:11px;color:rgba(255,213,168,0.5);min-width:36px;text-align:right;">第${i+1}章</span>
      <span style="font-size:13px;color:${i === cur ? '#ffd5a8' : 'rgba(255,213,168,0.8)'};font-weight:${i === cur ? '700' : '400'};flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(ch.title)}</span>
      ${i === cur ? '<span style="font-size:10px;color:#c8a882;">●</span>' : ''}
    </div>
  `).join('');
  showModal(`
    <div class="modal-handle"></div>
    <div style="font-size:14px;font-weight:700;color:#8b4513;margin-bottom:10px;text-align:center;">章节目录</div>
    <div style="max-height:360px;overflow-y:auto;margin:0 -16px;">${listHtml}</div>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">关闭</button>
  `);
}

function jumpToChapter(idx) {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n || idx < 0 || idx >= n.chapters.length) return;
  closeModal();
  novelReadingState.chapterIdx = idx;
  renderNovelPage(idx);
  updateNovelNavBar();
}

function toggleReadSettings() {
  const p = document.getElementById('novel-read-settings');
  if (p) p.classList.toggle('open');
}

function setFlipMode(mode, btn) {
  novelReadingState.flipMode = mode;
  document.querySelectorAll('#novel-read-settings .read-opt-btn[data-flip]').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
}

function setReadBg(color, btn) {
  novelReadingState.bg = color;
  const page = document.getElementById('novel-page-current');
  if (page) page.style.background = color;
  const isNight = color === '#1a2a1a';
  const textColor = isNight ? '#c8e0a8' : '#2d1a0e';
  if (page) {
    page.querySelectorAll('.novel-page-body').forEach(el => el.style.color = textColor);
    page.querySelectorAll('.novel-page-chap-title').forEach(el => el.style.color = isNight ? '#e8d5a8' : '');
  }
  // Update bg-color button active state
  const parent = btn?.parentElement;
  if (parent) parent.querySelectorAll('.read-opt-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
}

// Swipe support for page turning
function initNovelSwipe() {
  const vp = document.getElementById('novel-page-viewport');
  if (!vp || vp._swipeInit) return;
  vp._swipeInit = true;
  let startX = 0, startY = 0, startTime = 0;
  vp.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    startTime = Date.now();
  }, { passive: true });
  vp.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    const dt = Date.now() - startTime;
    if (dt > 500) return;
    const mode = novelReadingState.flipMode;
    if (mode === 'vertical') {
      if (Math.abs(dy) > 50 && Math.abs(dy) > Math.abs(dx)) {
        novelPageTurn(dy < 0 ? 1 : -1);
      }
    } else {
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
        novelPageTurn(dx < 0 ? 1 : -1);
      }
    }
  }, { passive: true });
}

async function aiGenerateChapterOutline() {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n) return;
  if (!S.settings.apiUrl || !S.settings.apiKey) { alert('请先在设置中配置API'); return; }

  const textarea = document.getElementById('novel-outline-input');
  const loadingEl = document.getElementById('novel-outline-loading');
  if (loadingEl) loadingEl.style.display = 'block';
  if (textarea) textarea.disabled = true;

  const prevChapters = n.chapters || [];
  const chapterNum = prevChapters.length + 1;
  const customCharCtx = n.customCharSetting || (n.recCharSettings ? n.recCharSettings.map(c=>`【${c.name}（${c.role}）】${c.desc}`).join('\n') : '');
  const customStoryCtx = n.customStorySetting || n.recWorldview || '';
  const usedPlots = prevChapters.map((c,i)=>`第${i+1}章《${c.title}》：${c.outline||c.content.substring(0,60).replace(/\n/g,' ')}…`).join('\n');
  const lastChapSnippet = prevChapters.length > 0 ? prevChapters[prevChapters.length-1].content.slice(-400) : '';

  const prompt = `你是一位专业小说策划，请为《${n.title}》生成第${chapterNum}章的故事大纲提案。
${n.desc ? `小说简介：${n.desc}` : ''}
${customCharCtx ? `人物设定：${customCharCtx}` : ''}
${customStoryCtx ? `故事背景：${customStoryCtx}` : ''}
${usedPlots ? `已发生剧情：\n${usedPlots}` : ''}
${lastChapSnippet ? `前章结尾：${lastChapSnippet}` : ''}

请直接输出第${chapterNum}章的大纲提案，60-100字，包含关键情节转折点，不要重复已有剧情，只输出大纲本身不要其他说明。`;

  try {
    const baseUrl = (S.settings.apiUrl||'').replace(/\/+$/, '').replace(/\/v1$/, '');
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
      body: JSON.stringify({ model: S.settings.apiModel || 'gpt-4o-mini', max_tokens: 300, messages: [{ role: 'user', content: prompt }], temperature: 0.9 })
    });
    const data = await resp.json();
    const text = data.choices?.[0]?.message?.content?.trim() || '';
    if (textarea && text) textarea.value = text;
  } catch(e) {
    clog('warn', 'AI大纲生成失败: ' + e.message);
  } finally {
    if (loadingEl) loadingEl.style.display = 'none';
    if (textarea) textarea.disabled = false;
    if (textarea) textarea.focus();
  }
}

async function generateNovelChapterFromOutline() {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n) return;
  if (!S.settings.apiUrl || !S.settings.apiKey) { alert('请先在设置中配置API'); return; }
  let outline = document.getElementById('novel-outline-input')?.value?.trim();
  // If outline is empty, delegate to auto-write
  if (!outline) { autoWriteNextChapter(); return; }
  const wordCount = n.targetWords || 800;
  
  const genSection = document.getElementById('novel-gen-section');
  const loadingEl = document.getElementById('novel-gen-loading');
  const genBtn = genSection?.querySelector('button');
  if (loadingEl) loadingEl.style.display = 'block';
  if (genBtn) genBtn.disabled = true;
  
  // Build context — 改用统一的 buildNovelContext
  const { charContext, wbContext, customCharCtx, customStoryCtx,
          usedPlotsBlock, lastChapFull, secondLastSnippet, paceHint, chapterNum } = buildNovelContext(n);

  const wbBound = (n.wbIds||[]).length > 0 || !!n.wbId;
  const wbNames = wbBound
    ? [...new Set([...(n.wbIds||[]), ...(n.wbId?[n.wbId]:[])])].map(id => { const wb = S.worldbooks.find(w=>w.id===id); return wb ? wb.name : ''; }).filter(Boolean)
    : [];
  const wbSystemNote = wbBound && wbNames.length
    ? `\n\n【⚠️ 世界书已绑定——最高优先级约束】\n本次创作已绑定世界书：${wbNames.join('、')}。user消息中的"世界书设定"区块包含所有词条详情，创作时必须：\n1. 完整阅读所有世界书词条再开始写作\n2. 人物的姓名、外貌、性格、能力、关系必须100%符合词条描述\n3. 世界规则、地理环境、势力格局不得自行发明或与词条矛盾\n4. 专有名词（人名、地名、术语）必须与世界书保持完全一致\n5. 违反以上任何一点均视为创作失败`
    : '';
  const systemPrompt = `你是一位经验丰富的长篇小说作家，正在为用户续写一部多章节小说。${getNovelStylePrompt(n)}
${getNovelUserInstruction(n)}${wbSystemNote}

【写作铁律】
- 禁止概括和总结式叙述，每个场景必须展开写
- 禁止模板化描写（套话、陈词滥调），所有描写必须新鲜具体独特
- 必须包含：人物具体动作细节、个性化对话（口语化、有角色个性）、环境氛围（烘托情绪）、适量心理活动
- 写得像真人写的，有节奏感、有留白、有细节突然放大
- 角色性格/行为模式必须严格符合角色卡，背景设定要自洽
- 正文中绝对不能出现"主角"二字，使用角色名替代

${paceHint}

【铁律：绝对禁止重复已发生的剧情】
已发生剧情事件列表中的所有情节节点，本章一律不得重复。本章必须从前文结束时的人物状态出发向前推进，写出全新情节发展。本章结尾需留下悬念或钩子。

【创作要求】
1. 只输出小说正文，第一行固定格式"章节标题：XXX"，之后直接写正文
2. 正文约${wordCount}字（允许±10%），中文，必须以句号结尾
3. 禁止出现任何AI提示性语言，直接开始写故事
4. 用户大纲中出现的所有人名必须在正文中原样使用，严禁将有名字的角色替换为泛称`;

  const userContent = `【小说基本信息】
书名：《${n.title}》
${n.desc ? `简介：${n.desc}` : ''}
${charContext ? `\n【关联角色设定】\n${charContext}` : ''}
${customCharCtx ? `\n【人物设定】\n${customCharCtx}` : ''}
${wbContext ? `\n${wbContext}` : ''}
${customStoryCtx ? `\n【故事/世界观设定】\n${customStoryCtx}` : ''}

【已发生的剧情事件——本章严禁重复以下任何情节（含章末状态）】
${usedPlotsBlock || '（无，这是第一章）'}

【前文内容，代表当前人物关系和故事状态】
${secondLastSnippet ? secondLastSnippet + '\n\n' : ''}${lastChapFull || '（无前文）'}

【本章任务】
现在写第${chapterNum}章，用户提供的本章大纲：
「${outline}」

请从上文结束的状态出发，在【已发生剧情】的基础上向前推进，创作约${wordCount}字的第${chapterNum}章正文。
⚠️ 再次确认：已发生过的误会、初见、相识场景一律不得在本章重演。`;

  try {
    // 修复：使用统一的 callChatAPI，支持流式回退，避免超时失败
    const text = await callChatAPI({
      model: S.settings.apiModel || 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userContent }
      ],
      max_tokens: Math.min(Math.ceil(wordCount * 2.5) + 500, 30000),
      temperature: S.settings.temperature ?? 0.85
    });
    
    // Extract title and content
    const titleMatch = text.match(/章节标题[：:]\s*(.+?)(?:\n|$)/);
    const chTitle = titleMatch ? titleMatch[1].trim() : `第${chapterNum}章`;
    let chContent = text.replace(/章节标题[：:].+?(?:\n|$)/, '').trim();
    chContent = sanitizeNovelContent(chContent, n);
    
    if (!n.chapters) n.chapters = [];
    const newChapter = { title: chTitle, content: chContent, outline: outline, ts: Date.now(), comments: [] };
    n.chapters.push(newChapter);
    saveNovels(S.novels);
    if (loadingEl) loadingEl.style.display = 'none';
    if (genBtn) genBtn.disabled = false;
    renderNovelReader(n);
    
    const newChapIdx2 = n.chapters.length - 1;
    if (n.enableComments && S.settings.apiKey) {
      setTimeout(() => generateChapterComments(newChapIdx2), 500);
    }
    // 改进②：异步生成章末状态摘要
    setTimeout(() => generateChapterStateSummary(n, newChapIdx2), 800);
    
    clog('info', `小说章节生成完成: 《${chTitle}》 ${chContent.length}字`);
    
    // Auto jump to reading mode for the new chapter
    setTimeout(() => {
      openReadingMode(n.chapters.length - 1);
    }, 300);
    
  } catch (err) {
    if (loadingEl) loadingEl.style.display = 'none';
    if (genBtn) genBtn.disabled = false;
    alert('生成失败: ' + err.message);
    clog('error', '小说章节生成失败: ' + err.message);
  }
}

async function generateChapterComments(chapterIdx) {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n || !n.chapters[chapterIdx]) return;
  if (!S.settings.apiKey) return;
  
  const ch = n.chapters[chapterIdx];
  const content = ch.content.substring(0, 800);
  
  // Pick 2-3 random NPC readers (use chars or generated names)
  const npcNames = ['书虫小Q', '夜读者', '晋江老书虫', '萌新读者', '追更狗', '文学少女', '深夜追文人', '云端读者'];
  const npcEmojis = ['📚','🌙','⭐','🌸','🔥','💫','🎀','🌺'];
  const commentCount = 2 + Math.floor(Math.random() * 2);
  
  try {
    const baseUrl = S.settings.apiUrl.replace(/\/+$/, '').replace(/\/v1$/, '');
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
      body: JSON.stringify({
        model: S.settings.apiModel || 'gpt-4o',
        messages: [{
          role: 'user',
          content: `你在番茄小说/晋江文学城看完了以下章节内容，请以普通读者的口吻发表${commentCount}条评论（每条30-80字），要求：
1. 评论要接地气，像真实读者的反应，可以催更、夸作者、分析剧情、表达情绪
2. 每条评论格式为：读者名||评论内容||引用的原文片段（可为空）
3. 读者名从如下列表选：${npcNames.slice(0,6).join('、')}
4. 每条用换行分隔

章节内容：
${content}`
        }],
        max_tokens: 600,
        temperature: 1.0
      })
    });
    const data = await resp.json();
    const text = data.choices?.[0]?.message?.content?.trim() || '';
    const lines = text.split('\n').filter(l => l.includes('||'));
    
    ch.comments = lines.map((line, i) => {
      const parts = line.split('||');
      return {
        name: parts[0]?.trim() || npcNames[i % npcNames.length],
        text: parts[1]?.trim() || '写得真好！',
        quote: parts[2]?.trim() || '',
        emoji: npcEmojis[i % npcEmojis.length],
        likes: Math.floor(Math.random() * 50),
        ts: Date.now() + i * 1000
      };
    }).filter(c => c.text);
    
    saveNovels(S.novels);
    renderNovelReader(n);
    clog('info', `章节评论生成完成: ${ch.comments.length}条`);
  } catch (err) {
    clog('warn', '章节评论生成失败: ' + err.message);
  }
}

// ==================== 小说导出 ====================
function exportNovel() {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n) return;
  const chapters = n.chapters || [];
  if (chapters.length === 0) { alert('还没有章节内容，无法导出。'); return; }

  showModal(`
    <div class="modal-handle"></div>
    <div class="modal-title" style="color:#8b4513;">导出小说</div>
    <div style="font-size:13px;color:#555;margin-bottom:14px;">《${escHtml(n.title)}》共${chapters.length}章</div>
    <button class="btn btn-primary full-width" style="background:linear-gradient(135deg,#c8a882,#8b4513);border:none;margin-bottom:8px;" onclick="doExportNovel('txt')">导出为 TXT 文本文件</button>
    <button class="btn btn-primary full-width" style="background:linear-gradient(135deg,#6ba3c8,#1a5c8b);border:none;margin-bottom:8px;" onclick="doExportNovel('md')">导出为 Markdown 文件</button>
    <button class="btn btn-secondary full-width mt8" onclick="closeModal()">取消</button>
  `);
}

function doExportNovel(format) {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n) return;
  const chapters = n.chapters || [];
  const totalWords = chapters.reduce((s, c) => s + (c.content||'').length, 0);

  let content = '';
  if (format === 'md') {
    content += `# ${n.title}\n\n`;
    if (n.charName) content += `**作者/角色**：${n.charName}\n\n`;
    if (n.desc) content += `**简介**：${n.desc}\n\n`;
    content += `**共 ${chapters.length} 章 · 约 ${totalWords} 字**\n\n---\n\n`;
    chapters.forEach((ch, i) => {
      content += `## 第${i+1}章 ${ch.title}\n\n`;
      ch.content.split('\n').forEach(line => {
        if (line.trim()) content += line + '\n\n';
      });
    });
  } else {
    content += `《${n.title}》\n`;
    if (n.charName) content += `角色：${n.charName}\n`;
    if (n.desc) content += `简介：${n.desc}\n`;
    content += `共${chapters.length}章 · 约${totalWords}字\n`;
    content += '═'.repeat(30) + '\n\n';
    chapters.forEach((ch, i) => {
      content += `第${i+1}章 ${ch.title}\n\n`;
      ch.content.split('\n').forEach(line => {
        if (line.trim()) content += '　　' + line + '\n';
      });
      content += '\n' + '─'.repeat(20) + '\n\n';
    });
  }

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${n.title}.${format}`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  closeModal();
  clog('info', `小说导出完成: 《${n.title}》.${format}`);
}

// generateNovelChapter is superseded by generateNovelChapterFromOutline which is called inline
async function generateNovelChapter() {
  // Legacy: just scroll to the outline input
  const el = document.getElementById('novel-outline-input');
  if (el) { closeModal(); el.focus(); }
}

function openNovelApp() {
  openApp('novel');
}

// ==================== 导入本地TXT小说 ====================
// ==================== NOVELS INDEXEDDB STORAGE ====================
// ==================== CHATS IndexedDB ====================
// Stores full chat history in IndexedDB to bypass ~5 MB localStorage quota.
const ChatsIDB = (() => {
  const DB_NAME = 'ai_phone_chats_db';
  const STORE   = 'chats';

  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
      };
      req.onsuccess = e => resolve(e.target.result);
      req.onerror  = () => reject(req.error);
    });
  }

  return {
    async save(chats) {
      // Helper: build a trimmed/compacted copy of chats to reduce size
      function compactChats(src, keepLast) {
        const out = {};
        for (const [k, msgs] of Object.entries(src)) {
          out[k] = (msgs || []).slice(-keepLast).map(m => {
            if (m.type === 'img') return { ...m, content: '[图片]' };
            return m;
          });
        }
        return out;
      }

      // ── Attempt 1: Save full data to IndexedDB ──
      try {
        const db = await openDB();
        await new Promise((res, rej) => {
          const tx = db.transaction(STORE, 'readwrite');
          tx.objectStore(STORE).put(chats, 'all');
          tx.oncomplete = res;
          tx.onerror = () => rej(tx.error);
        });
        db.close();
        return; // success
      } catch (err) {
        console.warn('ChatsIDB primary save failed:', err);
      }

      // ── Attempt 2: IndexedDB failed — trim images, keep last 100 msgs, retry IDB ──
      const compact100 = compactChats(chats, 100);
      try {
        const db = await openDB();
        await new Promise((res, rej) => {
          const tx = db.transaction(STORE, 'readwrite');
          tx.objectStore(STORE).put(compact100, 'all');
          tx.oncomplete = res;
          tx.onerror = () => rej(tx.error);
        });
        db.close();
        if (typeof showToast === 'function') showToast('⚠️ 存储空间不足，已自动清理旧图片');
        return; // success after trim
      } catch (err2) {
        console.warn('ChatsIDB trimmed save failed:', err2);
      }

      // ── Attempt 3: IDB completely full — try localStorage with aggressive trim (last 30 msgs) ──
      const compact30 = compactChats(chats, 30);
      try {
        localStorage.setItem('chats', JSON.stringify(compact30));
        if (typeof showToast === 'function') showToast('⚠️ 存储空间严重不足，仅保留最近30条消息');
        return;
      } catch (e3) {
        console.warn('chats localStorage fallback failed:', e3);
      }

      // ── Attempt 4: localStorage still full — clear other non-critical keys to free space, then retry ──
      try {
        const nonCritical = ['apiHistory', 'forumPosts', 'moments', 'musicList'];
        for (const key of nonCritical) {
          try { localStorage.removeItem(key); } catch {}
        }
        const compact20 = compactChats(chats, 20);
        localStorage.setItem('chats', JSON.stringify(compact20));
        if (typeof showToast === 'function') showToast('⚠️ 存储已满，已清理缓存并保留最近20条消息。建议导出备份后清空数据。');
      } catch (e4) {
        // Absolute last resort — nothing can be done, notify user prominently
        console.error('chats storage completely failed — all fallbacks exhausted:', e4);
        if (typeof showToast === 'function') {
          showToast('❌ 存储空间已满，消息无法保存！请前往设置清空数据或导出备份。');
        }
      }
    },

    async load() {
      try {
        const db = await openDB();
        const data = await new Promise((res, rej) => {
          const tx  = db.transaction(STORE, 'readonly');
          const req = tx.objectStore(STORE).get('all');
          req.onsuccess = () => res(req.result);
          req.onerror   = () => rej(req.error);
        });
        db.close();
        if (data && typeof data === 'object') return data;
      } catch (e) {
        console.warn('ChatsIDB load failed, falling back to localStorage', e);
      }
      return JSON.parse(localStorage.getItem('chats') || '{}');
    }
  };
})();

// ==================== CHARS IndexedDB ====================
// Stores characters (including base64 avatars) in IndexedDB to bypass
// the ~5 MB localStorage quota — especially important in WeChat WebView.
const CharsIDB = (() => {
  const DB_NAME = 'ai_phone_chars_db';
  const STORE   = 'chars';

  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
      };
      req.onsuccess = e => resolve(e.target.result);
      req.onerror  = () => reject(req.error);
    });
  }

  return {
    async save(chars) {
      // ── Attempt 1: Save full data to IndexedDB ──
      try {
        const db = await openDB();
        await new Promise((res, rej) => {
          const tx = db.transaction(STORE, 'readwrite');
          tx.objectStore(STORE).put(chars, 'all');
          tx.oncomplete = res;
          tx.onerror = () => rej(tx.error);
        });
        db.close();
        // Mirror a tiny no-avatar copy to localStorage as a quick-read cache
        try {
          const slim = chars.map(c => { const {avatar, ...rest} = c; return rest; });
          localStorage.setItem('chars_slim', JSON.stringify(slim));
        } catch(e) { /* ignore — IDB is the source of truth */ }
        return;
      } catch (err) {
        console.warn('CharsIDB primary save failed:', err);
      }

      // ── Attempt 2: IDB failed — strip avatars and retry IDB ──
      const noAvatar = chars.map(c => { const {avatar, ...rest} = c; return { ...rest, avatar: null }; });
      try {
        const db = await openDB();
        await new Promise((res, rej) => {
          const tx = db.transaction(STORE, 'readwrite');
          tx.objectStore(STORE).put(noAvatar, 'all');
          tx.oncomplete = res;
          tx.onerror = () => rej(tx.error);
        });
        db.close();
        if (typeof showToast === 'function') showToast('⚠️ 存储空间不足，头像已暂时清除');
        return;
      } catch (err2) {
        console.warn('CharsIDB stripped save failed:', err2);
      }

      // ── Attempt 3: IDB completely full — fallback to localStorage without avatars ──
      try {
        localStorage.setItem('chars', JSON.stringify(noAvatar));
        if (typeof showToast === 'function') showToast('⚠️ 存储空间严重不足，角色头像未能保存');
        return;
      } catch (e3) {
        console.warn('chars localStorage fallback also failed:', e3);
      }

      // ── Attempt 4: Clear non-critical keys and retry localStorage ──
      try {
        const nonCritical = ['apiHistory', 'forumPosts', 'moments', 'musicList', 'chars_slim'];
        for (const key of nonCritical) { try { localStorage.removeItem(key); } catch {} }
        localStorage.setItem('chars', JSON.stringify(noAvatar));
        if (typeof showToast === 'function') showToast('⚠️ 存储已满，已清理缓存并保存角色（头像除外）');
      } catch (e4) {
        console.error('chars storage completely failed:', e4);
        if (typeof showToast === 'function') showToast('❌ 存储空间已满，角色无法保存！请前往设置清空数据或导出备份。');
      }
    },

    async load() {
      // ── Attempt 1: Load from IndexedDB ──
      try {
        const db = await openDB();
        const data = await new Promise((res, rej) => {
          const tx  = db.transaction(STORE, 'readonly');
          const req = tx.objectStore(STORE).get('all');
          req.onsuccess = () => res(req.result);
          req.onerror   = () => rej(req.error);
        });
        db.close();
        if (Array.isArray(data) && data.length > 0) return data;
      } catch (e) {
        console.warn('CharsIDB load failed, falling back to localStorage', e);
      }
      // ── Attempt 2: Migrate from localStorage (first-run or IDB empty) ──
      const legacy = JSON.parse(localStorage.getItem('chars') || '[]');
      if (legacy.length > 0) {
        // Silently migrate to IDB in the background
        this.save(legacy).then(() => {
          try { localStorage.removeItem('chars'); } catch {}
        });
      }
      return legacy;
    }
  };
})();

// Stores full novel data (including large chapter content) in IndexedDB,
// bypassing the ~5 MB localStorage quota limit.
const NovelsIDB = (() => {
  const DB_NAME = 'ai_phone_novels_db';
  const STORE   = 'novels';

  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
      };
      req.onsuccess = e => resolve(e.target.result);
      req.onerror  = () => reject(req.error);
    });
  }

  return {
    async save(novels) {
      try {
        const db = await openDB();
        await new Promise((res, rej) => {
          const tx = db.transaction(STORE, 'readwrite');
          tx.objectStore(STORE).put(novels, 'all');
          tx.oncomplete = res;
          tx.onerror = () => rej(tx.error);
        });
        db.close();
      } catch (err) {
        // Fallback: try localStorage with content stripped to short previews
        try {
          const compact = novels.map(n => ({
            ...n,
            chapters: (n.chapters || []).map(c => ({
              ...c,
              content: (c.content || '').substring(0, 500)
            }))
          }));
          localStorage.setItem('novels', JSON.stringify(compact));
        } catch (e2) {
          console.warn('novels storage fallback also failed', e2);
        }
      }
    },

    async load() {
      try {
        const db = await openDB();
        const data = await new Promise((res, rej) => {
          const tx  = db.transaction(STORE, 'readonly');
          const req = tx.objectStore(STORE).get('all');
          req.onsuccess = () => res(req.result);
          req.onerror   = () => rej(req.error);
        });
        db.close();
        if (Array.isArray(data) && data.length > 0) return data;
      } catch (e) {
        console.warn('IDB load failed, falling back to localStorage', e);
      }
      // Fallback to localStorage
      return JSON.parse(localStorage.getItem('novels') || '[]');
    }
  };
})();

/** Replace every direct localStorage.setItem('novels', …) call with this. */
function saveNovels(novelsArray) {
  NovelsIDB.save(novelsArray); // async, fire-and-forget is fine for persistence
}

// ==================== FORUM POSTS IndexedDB ====================
// Saves forum posts (which can contain large base64 images) to IndexedDB,
// bypassing the ~5 MB localStorage quota limit.
const ForumIDB = (() => {
  const DB_NAME = 'ai_phone_forum_db';
  const STORE   = 'posts';

  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
      };
      req.onsuccess = e => resolve(e.target.result);
      req.onerror  = () => reject(req.error);
    });
  }

  return {
    async save(posts) {
      try {
        const db = await openDB();
        await new Promise((res, rej) => {
          const tx = db.transaction(STORE, 'readwrite');
          tx.objectStore(STORE).put(posts, 'all');
          tx.oncomplete = res;
          tx.onerror = () => rej(tx.error);
        });
        db.close();
      } catch (err) {
        // Fallback: strip images and save to localStorage
        try {
          const compact = posts.map(p => ({ ...p, img: p.img && p.img.startsWith('data:') ? null : p.img }));
          localStorage.setItem('forumPosts', JSON.stringify(compact));
        } catch (e2) {
          console.warn('ForumIDB fallback also failed', e2);
        }
      }
    },

    async load() {
      try {
        const db = await openDB();
        const data = await new Promise((res, rej) => {
          const tx  = db.transaction(STORE, 'readonly');
          const req = tx.objectStore(STORE).get('all');
          req.onsuccess = () => res(req.result);
          req.onerror   = () => rej(req.error);
        });
        db.close();
        if (Array.isArray(data)) return data;
      } catch (e) {
        console.warn('ForumIDB load failed, falling back to localStorage', e);
      }
      return JSON.parse(localStorage.getItem('forumPosts') || '[]');
    }
  };
})();

/** Save forum posts — always call this instead of localStorage directly */
function saveForumPosts() {
  ForumIDB.save(S.forumPosts);
}

// ==================== XHS POSTS IndexedDB ====================
// Saves XHS posts (which can contain large base64 images) to IndexedDB
const XhsIDB = (() => {
  const DB_NAME = 'ai_phone_xhs_db';
  const STORE   = 'posts';

  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
      };
      req.onsuccess = e => resolve(e.target.result);
      req.onerror  = () => reject(req.error);
    });
  }

  return {
    async save(posts) {
      try {
        const db = await openDB();
        await new Promise((res, rej) => {
          const tx = db.transaction(STORE, 'readwrite');
          tx.objectStore(STORE).put(posts, 'all');
          tx.oncomplete = res;
          tx.onerror = () => rej(tx.error);
        });
        db.close();
      } catch (err) {
        try {
          const compact = posts.map(p => ({ ...p, img: p.img && p.img.startsWith('data:') ? null : p.img }));
          localStorage.setItem('xhsPosts', JSON.stringify(compact));
        } catch (e2) {
          console.warn('XhsIDB fallback also failed', e2);
        }
      }
    },

    async load() {
      try {
        const db = await openDB();
        const data = await new Promise((res, rej) => {
          const tx  = db.transaction(STORE, 'readonly');
          const req = tx.objectStore(STORE).get('all');
          req.onsuccess = () => res(req.result);
          req.onerror   = () => rej(req.error);
        });
        db.close();
        if (Array.isArray(data)) return data;
      } catch (e) {
        console.warn('XhsIDB load failed, falling back to localStorage', e);
      }
      return JSON.parse(localStorage.getItem('xhsPosts') || '[]');
    }
  };
})();

// ==================== FAVORITES IndexedDB ====================
// 存储收藏消息，支持大量记录和图片内容
const FavoritesIDB = (() => {
  const DB_NAME = 'ai_phone_favorites_db';
  const STORE   = 'favorites';
  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = e => { const db = e.target.result; if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE); };
      req.onsuccess = e => resolve(e.target.result);
      req.onerror  = () => reject(req.error);
    });
  }
  return {
    async save(favorites) {
      try {
        const db = await openDB();
        await new Promise((res, rej) => { const tx = db.transaction(STORE, 'readwrite'); tx.objectStore(STORE).put(favorites, 'all'); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
        db.close();
      } catch (err) {
        console.warn('FavoritesIDB save failed, falling back to localStorage:', err);
        try { localStorage.setItem('favorites', JSON.stringify(favorites)); } catch(e2) { console.warn('favorites localStorage fallback failed:', e2); }
      }
    },
    async load() {
      try {
        const db = await openDB();
        const data = await new Promise((res, rej) => { const tx = db.transaction(STORE, 'readonly'); const req = tx.objectStore(STORE).get('all'); req.onsuccess = () => res(req.result); req.onerror = () => rej(req.error); });
        db.close();
        if (Array.isArray(data)) return data;
      } catch(e) { console.warn('FavoritesIDB load failed, falling back to localStorage', e); }
      return JSON.parse(localStorage.getItem('favorites') || '[]');
    }
  };
})();

// ==================== STICKERS IndexedDB ====================
// 存储用户贴纸，支持 base64 图片内容
const StickersIDB = (() => {
  const DB_NAME = 'ai_phone_stickers_db';
  const STORE   = 'stickers';
  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = e => { const db = e.target.result; if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE); };
      req.onsuccess = e => resolve(e.target.result);
      req.onerror  = () => reject(req.error);
    });
  }
  return {
    async save(stickers) {
      try {
        const db = await openDB();
        await new Promise((res, rej) => { const tx = db.transaction(STORE, 'readwrite'); tx.objectStore(STORE).put(stickers, 'all'); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
        db.close();
      } catch (err) {
        console.warn('StickersIDB save failed, falling back to localStorage:', err);
        try { localStorage.setItem('stickers', JSON.stringify(stickers)); } catch(e2) { console.warn('stickers localStorage fallback failed:', e2); }
      }
    },
    async load() {
      try {
        const db = await openDB();
        const data = await new Promise((res, rej) => { const tx = db.transaction(STORE, 'readonly'); const req = tx.objectStore(STORE).get('all'); req.onsuccess = () => res(req.result); req.onerror = () => rej(req.error); });
        db.close();
        if (Array.isArray(data)) return data;
      } catch(e) { console.warn('StickersIDB load failed, falling back to localStorage', e); }
      return JSON.parse(localStorage.getItem('stickers') || '[]');
    }
  };
})();

// ==================== DEXIE KV STORE (辅助通用存储) ====================
// 使用 Dexie.js 提供一个通用 KV 存储，用于迁移剩余 localStorage 大数据
// 比原生 IDB API 更简洁可靠，支持 Promise 链
let _dexieDB = null;
function getDexieDB() {
  if (_dexieDB) return _dexieDB;
  if (typeof Dexie === 'undefined') return null;
  try {
    const db = new Dexie('yunduo_kv');
    db.version(1).stores({ kv: 'key' });
    _dexieDB = db;
    return db;
  } catch(e) {
    console.warn('[Dexie] 初始化失败:', e);
    return null;
  }
}

const DexieKV = {
  async set(key, value) {
    const db = getDexieDB();
    if (!db) { try { localStorage.setItem(key, JSON.stringify(value)); } catch(e){} return; }
    try {
      await db.kv.put({ key, value });
    } catch(e) {
      console.warn('[DexieKV] set failed:', key, e);
      try { localStorage.setItem(key, JSON.stringify(value)); } catch(e2) {}
    }
  },
  async get(key, fallback = null) {
    const db = getDexieDB();
    if (!db) {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    }
    try {
      const rec = await db.kv.get(key);
      if (rec !== undefined) return rec.value;
    } catch(e) {
      console.warn('[DexieKV] get failed:', key, e);
    }
    // Fallback to localStorage
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  },
  async remove(key) {
    const db = getDexieDB();
    if (!db) { localStorage.removeItem(key); return; }
    try { await db.kv.delete(key); } catch(e) {}
    localStorage.removeItem(key);
  }
};

// ── 小说文风定义 ──────────────────────────────────────────────────────────
const NOVEL_WRITING_STYLES = {
  warm: {
    label: '温暖细腻',
    emoji: '🌷',
    desc: '温柔流淌，细腻入微，治愈人心',
    prompt: `写作风格：温暖细腻。语言温柔流动，用感官细节和生活小事传递情感，不堆砌华丽词藻。
【正面示例】"她把茶杯推过来，没有说话，只是用指尖轻轻碰了碰他的手背，像是在说——我在呢。" / "阳光从窗帘缝里漏进来，把地板切成一块一块的金色，猫蜷在里面，睡得毫无戒备。"
【避免写成】大段抒情感叹、"我的心像xxx一样xxx"式过度比喻、每句话都是排比。`
  },
  bingxin: {
    label: '冰心风格',
    emoji: '🌊',
    desc: '清澈纯净，爱的哲学，母爱海洋',
    prompt: `写作风格：仿冰心散文风格。语言清澈纯净，善用短小隽永的句式，以自然意象寄托深情，笔触温柔真挚。
【正面示例】"母亲的手，是我幼时最宽的海。那时我以为所有的爱都像那双手，是可以握住的。" / "繁星在上，我们在下，这世界原来这样小，却又这样大。"
【避免写成】现代网络语气、过于直白的情绪宣泄、复杂的悬疑情节。`
  },
  zhangailing: {
    label: '张爱玲风格',
    emoji: '🥀',
    desc: '苍凉华丽，心理精准，悲欢交织',
    prompt: `写作风格：仿张爱玲文风。语言华美苍凉，善用新奇精准的比喻刻画人物心理，叙事冷静克制中带着悲悯。
【正面示例】"她笑起来像是个很老的孩子，笑容里有一种比哭更叫人难受的东西。" / "他是她手里的烟，燃着的时候炙热，剩下的只有灰。"
【避免写成】平铺直叙的流水账、没有比喻的白描、过度温情或大团圆结局的煽情。`
  },
  sanmao: {
    label: '三毛风格',
    emoji: '🌵',
    desc: '流浪诗意，率真洒脱，爱与自由',
    prompt: `写作风格：仿三毛散文风格。文字自由率真，第一人称叙事，笔调轻盈但情感饱满，口语化亲切，时而幽默时而深情。
【正面示例】"荷西说他不懂我为什么要在沙漠里种花。我说，因为没有人规定沙漠里不能有花。他想了很久，点头，说，对。" / "我的行李永远是轻的，重的那部分，我放在心里带走了。"
【避免写成】正式书面语、过于沉重悲观的基调、没有生活细节的空洞抒情。`
  },
  romantic: {
    label: '言情甜宠',
    emoji: '🌸',
    desc: '细腻柔情，心跳场面，甜蜜互动',
    prompt: `写作风格：言情甜宠文风。大量细腻心理活动，甜蜜互动，对话撒糖，心跳感充分渲染，氛围温柔粉嫩。
【正面示例】"他低头的时候发现她在看自己，两个人都没有说话，她的脸先红了。他唇角弯了一下，轻声说，'被我抓到了。'" / "她假装在看书，眼神却偷偷飘过去——他今天怎么这么好看。"
【避免写成】平淡无感情波动的对话、过于强硬霸道没有甜感的男主、每章都是误会争吵。`
  },
  suspense: {
    label: '悬疑烧脑',
    emoji: '🕵️',
    desc: '铺垫伏笔，反转迭起，心理博弈',
    prompt: `写作风格：悬疑烧脑文风。注重铺垫伏笔，信息不对称制造张力，多短句增强紧迫感，每章末尾留钩子。
【正面示例】"照片里的人，我认识。但他死了十七年了。" / "她翻遍了整个房间，什么都没找到。直到她发现，那面镜子里的影子动了一下——却不是她动的。"
【避免写成】所有信息一次性交代清楚、心理描写过于冗长拖慢节奏、没有任何未解之谜的章节结尾。`
  },
  xianxia: {
    label: '仙侠古风',
    emoji: '⚔️',
    desc: '意境幽远，诗意古韵，飘逸灵动',
    prompt: `写作风格：仙侠古风文风。语言优美典雅，多用古典意象，场景如水墨画，战斗飘逸灵动，情感含蓄留余韵。
【正面示例】"他收剑入鞘，雪落在肩，并不抖落，只是站着，像一株被大雪压弯又未曾折断的松。" / "师兄，这世间的道，你教会了我，可那世间情，你偏偏忘了提。"
【避免写成】现代口语夹杂古风设定、战斗场面全是能量数值描述、过于世俗化的情节。`
  },
  xuanhuan: {
    label: '玄幻爽文',
    emoji: '🔥',
    desc: '热血激燃，升级打怪，爽感拉满',
    prompt: `写作风格：玄幻爽文文风。节奏明快，重点打斗和突破的爽感，力量对比鲜明，渲染充分，让读者热血沸腾。
【正面示例】"所有人都以为他废了。没人知道，那一刻他体内沉睡了十年的力量，彻底醒了。" / "天地色变，云层炸裂，他站在风眼中，身上的气息一重比一重，压得在场所有人跪地颤抖。"
【避免写成】大量内心独白代替行动、突破没有充分铺垫和渲染就草草带过、对手毫无威胁感。`
  },
  scifi: {
    label: '科幻硬核',
    emoji: '🤖',
    desc: '严谨设定，技术细节，世界构建',
    prompt: `写作风格：科幻硬核文风。注重设定自洽，穿插科学概念（有说服力即可），人物思维严密，语言冷静克制，信息密度高。
【正面示例】"飞船的引力补偿系统在第七宇宙速度临界点失效了，这意味着他们有十一分钟，来解决一个理论上无解的问题。" / "她盯着基因图谱，第1147号碱基对上的那个微小偏差，是意外，还是设计？"
【避免写成】科技只是背景板没有实际作用、主角靠运气解决科技难题、情感描写占比过高削弱科幻质感。`
  },
  urban: {
    label: '都市现实',
    emoji: '🏙️',
    desc: '贴近生活，接地气，真实细节',
    prompt: `写作风格：都市现实文风。语言贴近日常，对话口语化，细节真实，场景有烟火气，让读者强烈代入。
【正面示例】"下班路上，地铁里站满了人，她抓着吊环，闻着旁边人身上的汗味，想着冰箱里还有没有鸡蛋。" / "他说'没事'，但她知道，真的没事的人是不会说没事的。"
【避免写成】过于巧合的豪门偶遇、人物完全没有生活压力、对话像写作文一样正式书面。`
  },
  literary: {
    label: '纯文学',
    emoji: '📜',
    desc: '意象深远，象征隐喻，内敛克制',
    prompt: `写作风格：纯文学文风。语言精炼，多用意象和隐喻，留有大量留白，情感克制但有力量，细节皆有象征意义。
【正面示例】"他把那封信放回原处，没有打开。有些话，不知道，也是一种保全。" / "门关上的声音很轻，但那一下，比任何争吵都要响。"
【避免写成】直白说出情感"我很悲伤/我很开心"、过多解释象征含义、情节推进过快缺少留白与余韵。`
  }
};

/** 获取当前小说的文风 prompt 片段 */
function getNovelStylePrompt(novel) {
  const styleKey = novel?.writingStyle || 'warm';
  const style = NOVEL_WRITING_STYLES[styleKey] || NOVEL_WRITING_STYLES.warm;
  return style.prompt ? '\n\n' + style.prompt : '';
}

// ── 获取小说 {{user}} 指令 ──
function getNovelUserInstruction(n) {
  const userName = n?.userProtagonistName || S.settings.userName || '主角';
  return `【重要】小说中「${userName}」这个角色代表用户本人，请始终将其视为故事主角来塑造，不得写成普通第三方角色。【严禁】在生成的任何正文中出现"{{user}}"字样，所有地方一律使用角色名「${userName}」代替。【严禁】在正文中称呼读者为"你"、"读者"、"您"——必须使用角色名「${userName}」。【铁律·角色名保护】用户大纲中出现的所有具体角色名字（例如"小红"、"小明"、"林晓"等），在正文中必须原样使用这些名字，严禁将大纲里已经命名的任何角色替换成"主角"、"她"、"他"、"主人公"等泛称；每一个大纲角色都必须用其原始名字出现在正文中。`;
}

// ══════════════════════════════════════════════════════
//  📐  共享：构建小说上下文块（所有续写函数统一调用）
// ══════════════════════════════════════════════════════
function buildNovelContext(n) {
  const charIds = n.charIds || (n.charId ? [n.charId] : []);
  const chars = charIds.map(id => getChar(id)).filter(Boolean);
  // 改进①：角色卡截取从 200 字提升到 500 字，保留更多性格/口癖细节
  const charContext = chars.length > 0
    ? chars.map(c => `【${c.name}】${(c.persona||'').substring(0,500)}`).join('\n')
    : '';
  const wbContext = getNovelWbContext(n);
  const customCharCtx = n.customCharSetting ||
    (n.recCharSettings ? n.recCharSettings.map(c=>`【${c.name}（${c.role}）】${c.desc}`).join('\n') : '');
  const customStoryCtx = n.customStorySetting || n.recWorldview || '';

  const prevChapters = n.chapters || [];
  const chapterNum = prevChapters.length + 1;

  // 已发生剧情列表：标题 + 大纲/首80字 + 状态摘要（若有）
  const usedPlotsBlock = prevChapters.map((c, i) => {
    const base = `  第${i+1}章《${c.title}》：${c.outline || c.content.substring(0,80).replace(/\n/g,' ')}…`;
    return c.stateSummary ? base + `\n    └ 章末状态：${c.stateSummary}` : base;
  }).join('\n');

  // 改进①：最后一章传全文（不截断），最多 4000 字避免超窗口
  const lastChap = prevChapters[prevChapters.length - 1];
  const lastChapFull = lastChap
    ? `【第${prevChapters.length}章《${lastChap.title}》——正文（当前故事终点）】\n${lastChap.content.slice(-4000)}`
    : '';

  // 倒数第二章末尾扩大到 500 字，帮助衔接节奏
  const secondLast = prevChapters.length >= 2 ? prevChapters[prevChapters.length - 2] : null;
  const secondLastSnippet = secondLast
    ? `【第${prevChapters.length-1}章《${secondLast.title}》——结尾片段】\n${secondLast.content.slice(-500)}\n\n`
    : '';

  // 改进③：故事节奏感知（按进度判断当前阶段，提示 AI 调整节奏）
  const totalChaps = n.quickTotalChaps || n.totalChaps || 20;
  const progress = prevChapters.length / totalChaps;
  let paceHint = '';
  if (progress < 0.15)      paceHint = '【故事阶段】开篇铺垫期：重点建立世界感与人物关系，节奏可以舒缓，埋下伏笔。';
  else if (progress < 0.4)  paceHint = '【故事阶段】发展期：矛盾开始升温，人物关系推进，节奏稳步加快。';
  else if (progress < 0.65) paceHint = '【故事阶段】中段高潮前期：冲突持续激化，情感张力增强，本章要有明显推进感。';
  else if (progress < 0.85) paceHint = '【故事阶段】高潮期：核心矛盾爆发，情绪强烈，节奏紧凑，每场景都要有分量。';
  else                       paceHint = '【故事阶段】收尾期：逐步解决矛盾，情感归宿，节奏放缓但余韵悠长，为结局做好铺垫。';

  return { charContext, wbContext, customCharCtx, customStoryCtx,
           usedPlotsBlock, lastChapFull, secondLastSnippet, paceHint, chapterNum };
}

// ══════════════════════════════════════════════════════
//  ✨  改进②：章节写完后，异步生成「章末状态摘要」存入章节对象
// ══════════════════════════════════════════════════════
async function generateChapterStateSummary(n, chapterIdx) {
  if (!S.settings.apiUrl || !S.settings.apiKey) return;
  const ch = n.chapters[chapterIdx];
  if (!ch || ch.stateSummary) return; // 已有摘要则跳过
  try {
    const baseUrl = (S.settings.apiUrl||'').replace(/\/+$/,'').replace(/\/v1$/,'');
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
      body: JSON.stringify({
        model: S.settings.apiModel || 'gpt-4o',
        max_tokens: 120,
        temperature: 0.3,
        messages: [{
          role: 'user',
          content: `请用一句话（50字以内）总结以下章节结尾时的故事状态，格式：「人物关系/情感进展 + 当前悬念或下章起点」。只输出这句话，不要任何前缀。\n\n章节内容（末尾）：\n${ch.content.slice(-600)}`
        }]
      })
    });
    const data = await resp.json();
    const summary = data.choices?.[0]?.message?.content?.trim() || '';
    if (summary) {
      ch.stateSummary = summary;
      saveNovels(S.novels);
      clog('info', `章末状态摘要生成：${summary}`);
    }
  } catch(e) {
    // 静默失败，不影响主流程
    clog('warn', '章末状态摘要生成失败: ' + e.message);
  }
}

// ── 小说内容后处理：将 {{user}} / 读者 / 主角（泛称） 替换为角色名 ──
function sanitizeNovelContent(text, n) {
  const userName = n?.userProtagonistName || S.settings.userName;
  if (!userName) return text;
  // 替换 {{user}} 占位符
  text = text.replace(/\{\{user\}\}/gi, userName);
  // 替换独立出现的"读者"（前后不紧接其他汉字，避免误伤"广大读者"等词）
  // 兼容不支持 lookbehind 的浏览器：用捕获组保留前后界定符
  text = text.replace(/(^|[\s，。！？、：；【（])读者(?=[\s，。！？、：；】）]|$)/g,
    (m, before) => (before || '') + userName);
  // 更强力地替换"主角"（孤立出现的，非固定短语的）
  // 先替换行首的"主角"
  text = text.replace(/^主角(?=[，。！？、：；\s）】的说道走看想感觉])/gm, userName);
  // 再替换标点后的"主角"
  text = text.replace(/([\s，。！？、：；（【\n])主角(?=[，。！？、：；\s）】\n的说道走看想感觉叹皱眉])/g,
    (m, before) => before + userName);
  // 对于句中孤立的"主角"（两边都是非汉字字符或标点）
  text = text.replace(/([\s，。！？、：；「」【】（）])主角(?=[\s，。！？、：；「」【】（）的])/g,
    (m, before) => before + userName);
  // 替换小说叙述中出现的状态栏/系统框（如 <状态> 或 【状态栏】 等）
  text = text.replace(/<[^>\/\n]{1,30}>[\s\S]*?<\/[^>\n]{1,30}>/g, '');
  text = text.replace(/【(状态|属性|数值|系统|面板|数据)[^】]{0,30}】[^\n]*/g, '');
  return text.trim();
}

// ── 快速创作：查看章节大纲预览 ──
function showQuickNovelOutlinePreview() {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n || !n.quickOutlines) return;
  const written = (n.chapters || []).length;
  const items = n.quickOutlines.map((ch, i) => {
    const done = i < written;
    return `<div style="display:flex;align-items:flex-start;gap:8px;padding:7px 8px;border-radius:8px;background:${done ? 'rgba(16,185,129,0.07)' : 'rgba(79,184,176,0.04)'};border:1px solid ${done ? 'rgba(16,185,129,0.2)' : 'rgba(79,184,176,0.1)'};margin-bottom:5px;">
      <span style="font-size:10px;padding:1px 6px;border-radius:4px;background:${done ? '#10b981' : 'var(--primary)'};color:#fff;flex-shrink:0;margin-top:2px;">第${ch.num}章</span>
      <div style="flex:1;min-width:0;">
        <div style="font-size:12px;font-weight:700;color:var(--text);">${escHtml(ch.title)} ${done ? '✓' : ''}</div>
        <div style="font-size:11px;color:var(--text2);margin-top:2px;line-height:1.5;">${escHtml(ch.brief)}</div>
      </div>
    </div>`;
  }).join('');

  showModal(`
    <div class="modal-handle"></div>
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
      <div style="font-size:15px;font-weight:800;color:var(--accent);">章节大纲</div>
      <div style="font-size:11px;color:var(--text2);">已写 ${written}/${n.quickOutlines.length} 章</div>
    </div>
    <div style="max-height:380px;overflow-y:auto;">${items}</div>
    <button class="btn btn-secondary full-width mt10" onclick="closeModal()">关闭</button>
  `);
}

// ── 快速创作：刷新（重新生成）当前阅读章节 ──
async function quickNovelRefreshChapter() {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n || !n.quickMode) return;
  const idx = novelReadingState.chapterIdx;
  const ch = n.chapters[idx];
  if (!ch) return;

  const confirmMsg = `重新生成第 ${idx + 1} 章《${ch.title}》？
当前内容将被替换。`;
  if (!confirm(confirmMsg)) return;

  // Preserve chapters after idx, then restore them after regeneration
  const chaptersAfter = n.chapters.splice(idx); // removes idx and all after
  saveNovels(S.novels);

  // Show loading in the page
  const page = document.getElementById('novel-page-current');
  if (page) {
    page.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:#c8a882;text-align:center;padding:40px 20px;">
      <div style="font-size:36px;margin-bottom:12px;"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
      <div style="font-size:14px;font-weight:700;">AI 正在重新创作…</div>
      <div style="font-size:12px;margin-top:6px;opacity:0.7;">第 ${idx + 1} 章《${escHtml(ch.title)}》</div>
    </div>`;
  }

  // Generate new chapter at idx
  await quickNovelWriteChapter(n, idx);

  // Splice back the chapters that came after (with old idx+1 onward)
  if (chaptersAfter.length > 1) {
    // chaptersAfter[0] was the old chapter we replaced, skip it, keep the rest
    n.chapters.push(...chaptersAfter.slice(1));
    saveNovels(S.novels);
  }

  // After regeneration, restore reading position
  novelReadingState.chapterIdx = idx;
  renderNovelPage(idx);
  updateNovelNavBar();
}


// ── 获取小说世界书上下文（含全局世界书）──

// ── 手动编辑本章 ──
function openManualEditPanel() {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n) return;
  const idx = novelReadingState.chapterIdx;
  const ch = n.chapters[idx];
  if (!ch) return;

  const panel = document.getElementById('novel-manual-edit-panel');
  if (!panel) return;

  const hint = document.getElementById('manual-edit-chap-hint');
  if (hint) hint.textContent = `正在编辑：第${idx + 1}章《${ch.title}》`;

  const textarea = document.getElementById('manual-edit-content');
  if (textarea) {
    textarea.value = ch.content;
    // Live word count
    const wcEl = document.getElementById('manual-edit-wordcount');
    const updateWc = () => { if (wcEl) wcEl.textContent = `${textarea.value.length} 字`; };
    textarea.oninput = updateWc;
    updateWc();
  }

  // Close other panels
  const aiPanel = document.getElementById('novel-ai-edit-panel');
  if (aiPanel) aiPanel.style.transform = 'translateY(100%)';
  const writePanel = document.getElementById('novel-write-panel');
  if (writePanel) writePanel.style.transform = 'translateY(100%)';

  panel.style.transform = 'translateY(0)';
}

function closeManualEditPanel() {
  const panel = document.getElementById('novel-manual-edit-panel');
  if (panel) panel.style.transform = 'translateY(100%)';
}

function saveManualEdit() {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n) return;
  const idx = novelReadingState.chapterIdx;
  const ch = n.chapters[idx];
  if (!ch) return;

  const textarea = document.getElementById('manual-edit-content');
  if (!textarea) return;
  const newContent = textarea.value.trim();
  if (!newContent) { alert('内容不能为空'); return; }

  ch.content = newContent;
  ch.lastEditTs = Date.now();
  saveNovels(S.novels);
  closeManualEditPanel();
  renderNovelPage(idx);
  clog('info', `手动编辑保存: 第${idx+1}章 ${newContent.length}字`);
}

function getNovelWbContext(n) {
  const wbIds = n.wbIds || (n.wbId ? [n.wbId] : []);
  const globalWbIds = S.worldbooks.filter(w => w.isGlobal).map(w => w.id);
  const allWbIds = [...new Set([...wbIds, ...globalWbIds])];
  if (!allWbIds.length) return '';

  const wbBlocks = allWbIds
    .map(id => S.worldbooks.find(w => w.id === id))
    .filter(Boolean)
    .map(wb => {
      const enabledEntries = (wb.entries || []).filter(e => e.enabled !== false);
      if (!enabledEntries.length) return null;
      const entriesText = enabledEntries.map(e => {
        const keyLabel = (e.key || '').trim();
        const content = (e.content || '').trim();
        if (!content) return null;
        return keyLabel ? `▸ [${keyLabel}]\n${content}` : `▸ ${content}`;
      }).filter(Boolean).join('\n\n');
      return `===《${wb.name}》===\n${entriesText}`;
    })
    .filter(Boolean);

  if (!wbBlocks.length) return '';

  return `【世界书设定——创作必须严格遵守以下所有设定，绝对不得偏离或自行创造矛盾内容】
以下世界书是本小说的绝对准则。人物性格、世界观规则、地点描述、势力关系等一切细节均以此为准，不得与之矛盾。

${wbBlocks.join('\n\n')}

【世界书遵守要求】每一个词条的设定在正文中都必须得到体现或尊重；角色言行必须符合其词条中的性格描写；世界规则不得被打破；专有名词（地名、人名、势力名）必须与世界书保持一致。`;
}



// ==================== TXT NOVEL IMPORT ====================
function importTxtNovel() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.txt,text/plain';
  input.onchange = async e => {
    const file = e.target.files[0];
    if (!file) return;

    // Show progress modal
    showModal(`
      <div class="modal-handle"></div>
      <div class="modal-title" style="margin-bottom:12px;">导入中…</div>
      <div id="import-progress-label" style="font-size:13px;color:var(--text2);margin-bottom:10px;">正在读取文件…</div>
      <div style="background:var(--border);border-radius:8px;height:8px;overflow:hidden;">
        <div id="import-progress-bar" style="height:100%;background:var(--primary);border-radius:8px;width:0%;transition:width 0.3s;"></div>
      </div>
    `);

    const setProgress = (pct, label) => {
      const bar = document.getElementById('import-progress-bar');
      const lbl = document.getElementById('import-progress-label');
      if (bar) bar.style.width = pct + '%';
      if (lbl && label) lbl.textContent = label;
    };

    await new Promise(r => setTimeout(r, 60)); // let modal paint

    // ── 1. Read file; try UTF-8 then GBK fallback ──
    let raw;
    try {
      raw = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload  = ev => resolve(ev.target.result);
        reader.onerror = () => reject(new Error('文件读取失败'));
        reader.readAsText(file, 'UTF-8');
      });
    } catch (err) {
      closeModal();
      alert('文件读取失败：' + err.message);
      return;
    }

    // If too many replacement chars, retry with GBK
    if ((raw.match(/\uFFFD/g) || []).length > 50) {
      try {
        raw = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload  = ev => resolve(ev.target.result);
          reader.onerror = () => reject(new Error('GBK读取失败'));
          reader.readAsText(file, 'GBK');
        });
      } catch (_) { /* keep UTF-8 */ }
    }

    setProgress(20, '正在解析章节…');
    await new Promise(r => setTimeout(r, 30));

    // ── 2. Async chunked parse ──
    let novel;
    try {
      novel = await parseTxtNovelAsync(file.name, raw, setProgress);
    } catch (err) {
      closeModal();
      alert('章节解析失败：' + err.message);
      return;
    }

    if (!novel || !novel.chapters || novel.chapters.length === 0) {
      closeModal();
      alert('未能识别章节结构，请确认TXT文件包含"第X章"格式的章节标题');
      return;
    }

    setProgress(80, `保存 ${novel.chapters.length} 章到本地…`);
    await new Promise(r => setTimeout(r, 30));

    // ── 3. Save to IndexedDB (no size limit) ──
    S.novels.push(novel);
    await NovelsIDB.save(S.novels);

    setProgress(100, '完成！');
    await new Promise(r => setTimeout(r, 200));

    closeModal();
    renderNovel();
    showToast(`导入成功！共 ${novel.chapters.length} 章`);
    setTimeout(() => openNovel(novel.id), 300);
  };
  input.click();
}

/** Async version of parseTxtNovel — yields to the event loop to keep UI responsive */
async function parseTxtNovelAsync(filename, text, onProgress) {
  const title = filename.replace(/\.txt$/i, '').trim() || '未命名小说';

  const lines = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  await new Promise(r => setTimeout(r, 0));

  if (onProgress) onProgress(30, `共 ${lines.length.toLocaleString()} 行，识别章节中…`);

  const chapterPatterns = [
    // ── 经典"第X章/回/节/卷"格式 ──
    /^第\s*[零一二三四五六七八九十百千万\d〇]+\s*[章回节卷]/,
    /^【第\s*[零一二三四五六七八九十百千万\d〇]+\s*[章回节卷]/,
    /^卷\s*[零一二三四五六七八九十百千万\d〇]+/,

    // ── 英文 Chapter N ──
    /^Chapter\s+\d+/i,

    // ── 数字编号开头：001、1. 、1、标题 ──
    /^\d+\s*[、．.。]\s*.{1,}/,
    /^【\d+】/,

    // ── 标题 + 圆括号序号：被掠夺者的一天（1）、某章（二） ──
    /^.{1,40}[（(][零一二三四五六七八九十百千万\d]+[）)]\s*$/,

    // ── 标题 + 方括号序号：某篇[1] ──
    /^.{1,40}[【\[][零一二三四五六七八九十百千万\d]+[】\]]\s*$/,

    // ── 纯序号行：（1）、(2) 单独一行 ──
    /^[（(][零一二三四五六七八九十百千万\d]+[）)]\s*$/,

    // ── 特殊章节关键字：序章、楔子、尾声、番外、后记、前言、卷首语 ──
    /^(?:序章|楔子|尾声|终章|番外|后记|前言|卷首语|引子|序言|结局|外篇|插曲|间章)[\s\S]{0,30}$/,
  ];

  function isChapterLine(line) {
    const t = line.trim();
    if (!t || t.length > 60) return false;
    return chapterPatterns.some(p => p.test(t));
  }

  /**
   * 兜底：若正则全部未命中，尝试用"结构启发"检测章节标题行。
   * 逻辑：短行（≤40字）前后都被空行或长内容行包围，视为标题。
   * 仅在 chapStarts 为空时调用。
   */
  function detectByStructure() {
    const result = [];
    for (let i = 0; i < lines.length; i++) {
      const t = lines[i].trim();
      if (!t || t.length > 40 || t.length < 2) continue;
      // 前一行为空行或文件开头
      const prevEmpty = i === 0 || !lines[i - 1].trim();
      // 后一行为空行或非空内容
      const nextEmpty = i === lines.length - 1 || !lines[i + 1].trim();
      if (prevEmpty && nextEmpty) {
        result.push({ lineIdx: i, title: t });
      }
    }
    return result;
  }

  const chapStarts = [];
  for (let i = 0; i < lines.length; i++) {
    if (isChapterLine(lines[i])) chapStarts.push({ lineIdx: i, title: lines[i].trim() });
    if (i % 5000 === 0 && i > 0) {
      const pct = 30 + Math.round((i / lines.length) * 25);
      if (onProgress) onProgress(pct, `识别章节… ${i.toLocaleString()} / ${lines.length.toLocaleString()} 行`);
      await new Promise(r => setTimeout(r, 0));
    }
  }

  if (onProgress) onProgress(55, `找到 ${chapStarts.length} 章，提取内容…`);
  await new Promise(r => setTimeout(r, 0));

  // 若正则完全未命中，尝试结构启发法
  if (chapStarts.length === 0) {
    const structural = detectByStructure();
    if (structural.length > 0) chapStarts.push(...structural);
  }

  const chapters = [];

  if (chapStarts.length >= 1) {
    for (let i = 0; i < chapStarts.length; i++) {
      const start = chapStarts[i].lineIdx + 1;
      const end   = i + 1 < chapStarts.length ? chapStarts[i + 1].lineIdx : lines.length;
      const content = lines.slice(start, end).filter(l => l.trim()).join('\n').trim();
      chapters.push({
        title: chapStarts[i].title,
        content: content || '（本章内容为空）',
        ts: Date.now(), comments: [], originalContent: null
      });
      if (i % 50 === 0 && i > 0) {
        const pct = 55 + Math.round((i / chapStarts.length) * 20);
        if (onProgress) onProgress(pct, `提取章节内容… ${i} / ${chapStarts.length}`);
        await new Promise(r => setTimeout(r, 0));
      }
    }
    const preText = lines.slice(0, chapStarts[0].lineIdx).filter(l => l.trim()).join('\n').substring(0, 300);
    return {
      id: 'novel_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
      title, desc: preText || '从本地TXT文件导入',
      cover: '书', genre: '导入', chapters,
      targetWords: 800, isImported: true, importedAt: Date.now()
    };
  }

  // Fallback: no chapter markers — split by ~2500 chars
  if (onProgress) onProgress(60, '未找到章节标记，按长度自动分章…');
  await new Promise(r => setTimeout(r, 0));
  const fullText = lines.filter(l => l.trim()).join('\n');
  const CHUNK = 2500;
  const totalChunks = Math.max(1, Math.ceil(fullText.length / CHUNK));
  for (let i = 0; i < totalChunks; i++) {
    chapters.push({
      title: `第${i + 1}章`,
      content: fullText.slice(i * CHUNK, (i + 1) * CHUNK),
      ts: Date.now(), comments: []
    });
    if (i % 100 === 0 && i > 0) await new Promise(r => setTimeout(r, 0));
  }
  return {
    id: 'novel_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
    title, desc: '从本地TXT文件导入',
    cover: '书', genre: '导入', chapters,
    targetWords: 800, isImported: true, importedAt: Date.now()
  };
}

// ==================== AI 修改章节内容 ====================
// 临时存储AI生成的新内容，等待用户确认
let _aiEditPendingContent = null;
let _aiEditPendingRequest = null;

function openAiEditPanel() {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n) return;
  const idx = novelReadingState.chapterIdx;
  const ch = n.chapters[idx];
  if (!ch) return;

  const hint = document.getElementById('ai-edit-chap-hint');
  if (hint) hint.textContent = `正在修改：第${idx + 1}章《${ch.title}》`;

  const reqInput = document.getElementById('ai-edit-request');
  if (reqInput) reqInput.value = '';

  const loading = document.getElementById('ai-edit-loading');
  if (loading) loading.style.display = 'none';

  const btn = document.getElementById('ai-edit-btn');
  if (btn) { btn.disabled = false; btn.style.opacity = '1'; }

  // 重置预览区，显示输入区
  const inputArea = document.getElementById('ai-edit-input-area');
  const previewArea = document.getElementById('ai-edit-preview-area');
  if (inputArea) inputArea.style.display = 'block';
  if (previewArea) previewArea.style.display = 'none';

  // 默认字数选项设为"保持原文"
  const wc = document.getElementById('ai-edit-word-count');
  if (wc) wc.value = '0';

  _aiEditPendingContent = null;
  _aiEditPendingRequest = null;

  const panel = document.getElementById('novel-ai-edit-panel');
  if (panel) panel.style.transform = 'translateY(0)';

  // Also close other panels
  const settings = document.getElementById('novel-read-settings');
  if (settings) settings.classList.remove('open');
  const writePanel = document.getElementById('novel-write-panel');
  if (writePanel) writePanel.classList.remove('open');

  setTimeout(() => {
    const ta = document.getElementById('ai-edit-request');
    if (ta) ta.focus();
  }, 380);
}

function closeAiEditPanel() {
  const panel = document.getElementById('novel-ai-edit-panel');
  if (panel) panel.style.transform = 'translateY(100%)';
  _aiEditPendingContent = null;
  _aiEditPendingRequest = null;
}

// 用户点击"不保存"——丢弃AI结果，回到输入界面
function aiEditDiscard() {
  _aiEditPendingContent = null;
  const inputArea = document.getElementById('ai-edit-input-area');
  const previewArea = document.getElementById('ai-edit-preview-area');
  if (inputArea) inputArea.style.display = 'block';
  if (previewArea) previewArea.style.display = 'none';
  showToast('已取消，原章节内容未改动');
}

// 用户点击"重新生成"——保留要求，重新调用AI
function aiEditRetry() {
  _aiEditPendingContent = null;
  const inputArea = document.getElementById('ai-edit-input-area');
  const previewArea = document.getElementById('ai-edit-preview-area');
  if (inputArea) inputArea.style.display = 'block';
  if (previewArea) previewArea.style.display = 'none';
  // 直接重新生成
  doAiEditChapter();
}

// 用户点击"保存并替换"——正式写入章节
function aiEditSave() {
  if (!_aiEditPendingContent) return;
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n) return;
  const idx = novelReadingState.chapterIdx;
  const ch = n.chapters[idx];
  if (!ch) return;

  // 保存原始内容（仅第一次）
  if (!ch.originalContent) {
    ch.originalContent = ch.content;
  }

  ch.content = _aiEditPendingContent;
  ch.lastEditRequest = _aiEditPendingRequest || '';
  ch.lastEditTs = Date.now();

  saveNovels(S.novels);
  closeAiEditPanel();
  renderNovelPage(idx);

  showToast('章节已保存！');
  clog('info', `AI修改章节已保存: 第${idx + 1}章《${ch.title}》`);
}

async function doAiEditChapter() {
  const n = S.novels.find(v => v.id === S.currentNovelId);
  if (!n) return;
  if (!S.settings.apiUrl || !S.settings.apiKey) {
    alert('请先在设置中配置AI API（Key和地址）');
    return;
  }

  const idx = novelReadingState.chapterIdx;
  const ch = n.chapters[idx];
  if (!ch) return;

  const reqInput = document.getElementById('ai-edit-request');
  const request = reqInput ? reqInput.value.trim() : '';
  if (!request) {
    alert('请输入修改要求');
    return;
  }

  // 获取目标字数
  const wcEl = document.getElementById('ai-edit-word-count');
  const targetWordCount = wcEl ? parseInt(wcEl.value) : 0;
  const currentLen = (ch.content || '').length;
  // 若保持原文但原文过短（<200字），给一个合理的最低字数
  const effectiveCurrentLen = Math.max(currentLen, 200);
  const finalWordCount = targetWordCount > 0 ? targetWordCount : effectiveCurrentLen;

  const loading = document.getElementById('ai-edit-loading');
  const btn = document.getElementById('ai-edit-btn');
  if (loading) loading.style.display = 'block';
  if (btn) { btn.disabled = true; btn.style.opacity = '0.5'; }

  const currentContent = ch.content || '';
  const chapterTitle = ch.title || `第${idx + 1}章`;

  // 获取下一章内容（用于防止剧情越界）
  const nextCh = n.chapters[idx + 1];
  const nextChapterBoundary = nextCh
    ? `\n\n【⚠️ 剧情边界——严禁越过】\n本章修改后的结局，必须停留在下一章（第${idx + 2}章《${nextCh.title || ''}》）开始之前。\n下一章开篇内容如下（仅供参考结尾边界，不得将其情节写入本章）：\n${(nextCh.content || '').substring(0, 300)}……`
    : '';

  // 计算安全的max_tokens（每个中文字约1.8 token，加上缓冲）
  // 至少给4096，确保不会因为token太少导致输出截断
  const safeMaxTokens = Math.max(4096, Math.ceil(finalWordCount * 2.5) + 800);

  // 字数下限/上限
  const minWords = Math.floor(finalWordCount * 0.92);
  const maxWords = Math.ceil(finalWordCount * 1.08);

  try {
    const baseUrl = S.settings.apiUrl.replace(/\/+$/, '').replace(/\/v1$/, '');
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${S.settings.apiKey}`
      },
      body: JSON.stringify({
        model: S.settings.apiModel || 'gpt-4o',
        messages: [
          {
            role: 'system',
            content: `你是一位专业的长篇小说编辑，负责按用户要求改写章节内容。你必须同时严格遵守以下所有规则，缺一不可：

═══════════════════════════════
【第一优先级：字数硬性要求】
═══════════════════════════════
目标字数：${finalWordCount}字（允许范围：${minWords}~${maxWords}字）
• 输出必须达到 ${minWords} 字以上，这是绝对底线
• 字数不足时：必须扩写场景细节、人物内心独白、环境描写、对话互动，直到达标
• 字数超出时：精简冗余描写，但不得删除关键情节
• 禁止以任何理由输出少于 ${minWords} 字的内容

═══════════════════════════════
【第二优先级：严格执行修改要求】
═══════════════════════════════
• 用户的【修改要求】是内容层面的核心指令，必须被完整、准确地体现在改写结果中
• 不得敷衍修改、表面改动，必须实质性地按要求改写
• 修改要求中涉及的所有角色、情节、语气、风格变化，都必须在输出中清晰体现

═══════════════════════════════
【第三优先级：剧情边界约束】
═══════════════════════════════
• 本章结尾的故事发展，不得越过或提前触及下一章已有的剧情内容
• 必须在本章应有的故事节点处结束，为下一章留有完整的剧情空间

═══════════════════════════════
【格式规则】
═══════════════════════════════
• 直接输出正文，不要章节标题、编号、说明文字、注释
• 不要在开头重复章节标题
• 不要在结尾附加字数说明或编辑注释`
          },
          {
            role: 'user',
            content: `【小说】《${n.title}》
【本章】第${idx + 1}章《${chapterTitle}》
【原文字数】${currentLen}字
【目标字数】${finalWordCount}字（必须输出 ${minWords}~${maxWords} 字，低于${minWords}字视为失败）

════════════════════
【修改要求】（必须完整执行）
════════════════════
${request}

════════════════════
【原文内容】
════════════════════
${currentContent}
${nextChapterBoundary}

════════════════════
【输出要求再次确认】
════════════════════
1. 严格按照上方【修改要求】进行改写，不得遗漏任何一条要求
2. 输出字数必须在 ${minWords}~${maxWords} 字之间，不足须扩写，绝对不能低于${minWords}字
3. 故事发展不得越过下一章的剧情起点（如有下一章边界信息，请严格遵守）
4. 直接输出修改后的正文，立即开始：`
          }
        ],
        max_tokens: safeMaxTokens,
        temperature: S.settings.temperature ?? 0.78
      })
    });

    const data = await resp.json();
    // 兼容不同API返回格式
    let newContent = '';
    if (data.choices?.[0]?.message?.content) {
      newContent = data.choices[0].message.content.trim();
    } else if (data.choices?.[0]?.text) {
      newContent = data.choices[0].text.trim();
    }
    if (!newContent) {
      const errMsg = data.error?.message || data.message || '未知错误';
      throw new Error('AI未返回有效内容：' + errMsg);
    }

    // 若输出字数严重不足（低于目标的50%），给出警告但仍展示
    const actualLen = newContent.length;
    const warnShort = targetWordCount > 0 && actualLen < finalWordCount * 0.5;

    // 存入待确认内容
    _aiEditPendingContent = newContent;
    _aiEditPendingRequest = request;

    // 隐藏loading，显示预览
    if (loading) loading.style.display = 'none';
    if (btn) { btn.disabled = false; btn.style.opacity = '1'; }

    const inputArea = document.getElementById('ai-edit-input-area');
    const previewArea = document.getElementById('ai-edit-preview-area');
    const previewContent = document.getElementById('ai-edit-preview-content');
    const previewWc = document.getElementById('ai-edit-preview-wordcount');

    if (previewContent) previewContent.textContent = newContent;
    if (previewWc) {
      previewWc.textContent = `约${actualLen}字${warnShort ? `（⚠️ 未达目标${finalWordCount}字，建议重新生成）` : targetWordCount > 0 ? `（目标${finalWordCount}字 ✓）` : ''}`;
      if (warnShort && previewWc) previewWc.style.color = '#ff9966';
    }
    if (inputArea) inputArea.style.display = 'none';
    if (previewArea) previewArea.style.display = 'block';

    clog('info', `AI修改章节预览: 第${idx + 1}章《${chapterTitle}》，约${actualLen}字（目标${finalWordCount}字）`);

  } catch (err) {
    if (loading) loading.style.display = 'none';
    if (btn) { btn.disabled = false; btn.style.opacity = '1'; }
    alert('AI修改失败：' + err.message);
  }
}

async function aiGenerateNovelTitles() {
  const catKey = novelState.subcat;
  const cat = catKey ? NOVEL_CATS_DATA[catKey] : null;
  if (!cat) {
    showToast('请先选择一个分类');
    return;
  }
  if (!S.settings.apiUrl || !S.settings.apiKey) {
    showToast('请先在设置中配置API');
    return;
  }
  showToast('AI正在生成新书名...');
  try {
    const prompt = `请为【${cat.label}】类型的网络小说生成10个吸引人的书名。
类型特点：${cat.theme}
要求：
1. 书名要有创意，朗朗上口，符合该类型的风格
2. 长度在4-15字之间
3. 要有代入感和吸引力
4. 每个书名一行，只输出书名，不要编号或说明`;
    const baseUrl = (S.settings.apiUrl||'').replace(/\/+$/, '').replace(/\/v1$/, '');
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
      body: JSON.stringify({ model: S.settings.apiModel || 'gpt-4o-mini', max_tokens: 400, messages: [{ role: 'user', content: prompt }], temperature: 0.95 })
    });
    const data = await resp.json();
    const text = data.choices?.[0]?.message?.content?.trim() || '';
    const newTitles = text.split('\n').map(t => t.replace(/^[\d\.\-\s「」《》]+/, '').trim()).filter(t => t.length > 2 && t.length < 30);
    if (newTitles.length > 0) {
      // Add new AI-generated titles to the category
      cat.titles = [...newTitles, ...cat.titles].slice(0, 40);
      // Reset seed to show new titles
      novelState.shuffleSeeds[catKey] = Math.floor(Math.random() * 0xffffff) + 1;
      renderNovelCatContent();
      showToast(`AI已生成${newTitles.length}个新书名！`);
    } else {
      showToast('生成失败，请重试');
    }
  } catch(e) {
    showToast('生成失败：' + e.message);
  }
}

// ==================== NOVEL SEARCH ====================
// State for the search screen
const nsState = {
  tags: [],       // string[]
  freq: 'nv',     // 'nv' | 'nan' | 'auto'
  nvCount: 'single',  // 'single'|'multi'|'none'
  nanCount: 'single',
  count: 5        // 1-10
};

// Conflict pairs: any tag from groupA + any from groupB = conflict
const NS_CONFLICT_GROUPS = [
  { a: ['都市','现代','当代','当今','现实'], b: ['古代','古风','古代言情','穿越','仙侠','玄幻','修仙','民国','年代','武侠','宫斗','宫廷'] },
  { a: ['仙侠','修仙','玄幻'], b: ['科幻','星际','末世','赛博朋克'] },
  { a: ['甜宠','甜甜','轻松','治愈','纯爱'], b: ['虐恋','虐心','悲剧','BE','虐文','纯虐','虐到哭'] },
  { a: ['搞笑','喜剧','轻松'], b: ['悬疑','恐怖','惊悚','黑暗','沉重'] },
  { a: ['女频','女主视角'], b: ['男频','男主视角'] }
];

function openNovelSearch() {
  showScreen('screen-novel-search');
  // Reset state
  nsState.tags = [];
  nsState.freq = 'nv';
  nsState.nvCount = 'single';
  nsState.nanCount = 'single';
  nsState.count = 5;
  nsRenderChips();
  nsUpdateCountDisplay();
  nsSetFreq('nv');
  // Clear results and input
  const inp = document.getElementById('ns-tag-input');
  if (inp) inp.value = '';
  const results = document.getElementById('ns-results');
  if (results) results.innerHTML = '';
  const loading = document.getElementById('ns-gen-loading');
  if (loading) loading.style.display = 'none';
  const btn = document.getElementById('ns-gen-btn');
  if (btn) btn.style.display = 'block';
}

function clearNovelSearch() {
  nsState.tags = [];
  const inp = document.getElementById('ns-tag-input');
  if (inp) inp.value = '';
  const results = document.getElementById('ns-results');
  if (results) results.innerHTML = '';
  nsRenderChips();
}

function addNovelSearchTag() {
  const inp = document.getElementById('ns-tag-input');
  if (!inp) return;
  const raw = inp.value.trim();
  if (!raw) return;
  // Support comma/space/pause separated input (e.g. "都市,甜宠" or "都市 甜宠")
  const newTags = raw.split(/[,，、\s]+/).map(t => t.trim()).filter(t => t.length > 0);
  let added = 0;
  newTags.forEach(tag => {
    if (!nsState.tags.includes(tag) && nsState.tags.length < 20) {
      nsState.tags.push(tag);
      added++;
    }
  });
  inp.value = '';
  nsRenderChips();
  nsCheckConflicts();
}

function removeNovelSearchTag(tag) {
  nsState.tags = nsState.tags.filter(t => t !== tag);
  nsRenderChips();
  nsCheckConflicts();
}

function nsRenderChips() {
  const container = document.getElementById('ns-chips');
  if (!container) return;
  if (nsState.tags.length === 0) {
    container.innerHTML = '<span style="font-size:11px;color:var(--text2);font-style:italic;">暂无标签，输入后按回车或点添加</span>';
    return;
  }
  const conflictTags = nsGetConflictTags();
  container.innerHTML = nsState.tags.map(tag => `
    <span class="ns-chip ${conflictTags.has(tag) ? 'conflict' : ''}" onclick="removeNovelSearchTag('${escHtml(tag)}')">
      ${escHtml(tag)} <span class="rm">×</span>
    </span>
  `).join('');
}

function nsGetConflictTags() {
  const conflicted = new Set();
  const tags = nsState.tags;
  NS_CONFLICT_GROUPS.forEach(g => {
    const hasA = tags.filter(t => g.a.some(a => t.includes(a) || a.includes(t)));
    const hasB = tags.filter(t => g.b.some(b => t.includes(b) || b.includes(t)));
    if (hasA.length > 0 && hasB.length > 0) {
      hasA.forEach(t => conflicted.add(t));
      hasB.forEach(t => conflicted.add(t));
    }
  });
  return conflicted;
}

function nsCheckConflicts() {
  const hint = document.getElementById('ns-conflict-hint');
  if (!hint) return;
  const conflicted = nsGetConflictTags();
  if (conflicted.size === 0) {
    hint.style.display = 'none';
    return;
  }
  const pairs = [];
  NS_CONFLICT_GROUPS.forEach(g => {
    const tagsInA = nsState.tags.filter(t => g.a.some(a => t.includes(a) || a.includes(t)));
    const tagsInB = nsState.tags.filter(t => g.b.some(b => t.includes(b) || b.includes(t)));
    if (tagsInA.length > 0 && tagsInB.length > 0) {
      pairs.push(`「${tagsInA.join('、')}」与「${tagsInB.join('、')}」`);
    }
  });
  hint.style.display = 'block';
  hint.innerHTML = `⚠️ 以下标签存在矛盾，AI将尝试协调，但建议删除其中之一：<br>${pairs.join('<br>')}`;
}

function nsSetFreq(freq) {
  nsState.freq = freq;
  ['nv','nan','auto'].forEach(f => {
    const btn = document.getElementById('nsg-freq-' + f);
    if (btn) btn.classList.toggle('active', f === freq);
  });
  const nvGroup = document.getElementById('ns-nv-group');
  const nanGroup = document.getElementById('ns-nan-group');
  if (nvGroup) nvGroup.style.display = (freq === 'nv' || freq === 'auto') ? 'block' : 'none';
  if (nanGroup) nanGroup.style.display = (freq === 'nan' || freq === 'auto') ? 'block' : 'none';
}

function nsSetProtagCount(freq, count) {
  if (freq === 'nv') nsState.nvCount = count;
  else nsState.nanCount = count;
  ['single','multi','none'].forEach(c => {
    const btn = document.getElementById(`nsg-${freq}-${c}`);
    if (btn) btn.classList.toggle('active', c === count);
  });
}

function nsAdjCount(delta) {
  nsState.count = Math.max(1, Math.min(10, nsState.count + delta));
  nsUpdateCountDisplay();
}

function nsUpdateCountDisplay() {
  const el = document.getElementById('ns-count-display');
  if (el) el.textContent = nsState.count;
}

function nsProtagHint() {
  const freq = nsState.freq;
  if (freq === 'nv') {
    const m = { single: '单男主', multi: '多男主', none: '无男主' };
    return `女频/${m[nsState.nvCount] || '单男主'}`;
  } else if (freq === 'nan') {
    const m = { single: '单女主', multi: '多女主', none: '无女主' };
    return `男频/${m[nsState.nanCount] || '单女主'}`;
  } else {
    // auto: combine both
    const nv = { single: '单男主', multi: '多男主', none: '无男主' };
    const nan = { single: '单女主', multi: '多女主', none: '无女主' };
    return `不限频道，女频${nv[nsState.nvCount] || '单男主'}或男频${nan[nsState.nanCount] || '单女主'}`;
  }
}

async function executeNovelSearch() {
  if (!S.settings.apiUrl || !S.settings.apiKey) {
    showToast('请先在设置中配置API');
    return;
  }
  if (nsState.tags.length === 0) {
    showToast('请至少添加一个标签');
    return;
  }
  const conflicted = nsGetConflictTags();
  // Don't block if conflicted, just let AI try

  const btn = document.getElementById('ns-gen-btn');
  const loading = document.getElementById('ns-gen-loading');
  const results = document.getElementById('ns-results');
  if (btn) btn.style.display = 'none';
  if (loading) loading.style.display = 'block';
  if (results) results.innerHTML = '';

  const tagStr = nsState.tags.join('、');
  const protagHint = nsProtagHint();
  const count = nsState.count;

  const prompt = `你是一位专业的网络小说编辑，请根据以下标签，生成${count}个独特且吸引人的网络小说书名。

【标签】：${tagStr}
【频道与主角设定】：${protagHint}
【要求】：
1. 严格根据标签内容来命名，书名必须体现标签的核心元素
2. ${count}个书名必须完全不同，不允许任何两本重复或高度相似
3. 书名长度4-16字，朗朗上口，有代入感，符合网络小说命名规律
4. 如果标签包含矛盾元素（如都市+古代），请选择其中一个主要风格，或者创意性地融合
5. 只输出书名，每行一个，不要编号、序号、引号或任何说明文字
6. 必须输出恰好${count}个书名，不多不少`;

  try {
    const baseUrl = (S.settings.apiUrl||'').replace(/\/+$/, '').replace(/\/v1$/, '');
    const resp = await fetch(baseUrl + '/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${S.settings.apiKey}` },
      body: JSON.stringify({
        model: S.settings.apiModel || 'gpt-4o-mini',
        max_tokens: 600,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.95
      })
    });
    const data = await resp.json();
    const text = data.choices?.[0]?.message?.content?.trim() || '';
    // Parse titles: one per line, strip common prefixes
    const rawTitles = text.split('\n')
      .map(t => t.replace(/^[\d\.\-\s「」《》\[\]【】]+/, '').replace(/[「」《》\[\]【】]+$/, '').trim())
      .filter(t => t.length >= 2 && t.length <= 30);
    // Deduplicate
    const titles = [...new Set(rawTitles)].slice(0, count);

    if (loading) loading.style.display = 'none';
    if (btn) btn.style.display = 'block';

    if (titles.length === 0) {
      if (results) results.innerHTML = `<div style="text-align:center;padding:30px 20px;color:var(--text2);">生成失败，请重试</div>`;
      return;
    }

    // Determine catKey for clicking into novel detail
    // Pick catKey based on tags matching NOVEL_CATS_DATA
    function guessCatKey(tags) {
      const tagStr = tags.join('');
      const freq = nsState.freq;
      // Genre detection
      if (/仙|修仙|宗门|灵根|飞升/.test(tagStr)) return freq === 'nan' ? 'nan_xiuxian' : 'nv_gufeng';
      if (/玄幻|战神|修炼|魔法/.test(tagStr)) return freq === 'nan' ? 'nan_xuanhuan' : 'nv_xuanyi';
      if (/古代|古风|将军|皇上|太子|侯/.test(tagStr)) return freq === 'nan' ? 'nan_lishi' : 'nv_gufeng';
      if (/穿越|重生/.test(tagStr)) return freq === 'nan' ? 'nan_zhongsheng' : 'nv_chuanyue';
      if (/星际|宇宙|机甲/.test(tagStr)) return freq === 'nan' ? 'nan_xingji' : 'nv_xingji';
      if (/悬疑|推理|侦探|案件|谜/.test(tagStr)) return freq === 'nan' ? 'nan_xuanyi' : 'nv_xuanyi';
      if (/恐怖|灵异|鬼/.test(tagStr)) return 'nv_kongbu';
      if (/末世|丧尸|异能/.test(tagStr)) return 'nan_moshi';
      if (/游戏|电竞/.test(tagStr)) return 'nan_youxi';
      if (/种田|农家|田园/.test(tagStr)) return 'nv_zhongtian';
      if (/宫斗|后宫/.test(tagStr)) return 'nv_gongdou';
      if (/虐恋|虐心|BE/.test(tagStr)) return 'nv_nuelian';
      if (/甜宠|总裁|霸总|宠/.test(tagStr)) return 'nv_tianpan';
      if (/民国/.test(tagStr)) return 'nv_minguo';
      if (/百合/.test(tagStr)) return 'nv_baihe';
      return freq === 'nan' ? 'nan_dushi' : 'nv_tianpan';
    }
    const catKey = guessCatKey(nsState.tags);
    const cat = NOVEL_CATS_DATA[catKey] || NOVEL_CATS_DATA['nv_tianpan'];

    results.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;padding:10px 4px 6px;">
        <div style="width:3px;height:16px;background:var(--primary);border-radius:2px;"></div>
        <span style="font-size:14px;font-weight:700;color:var(--text);">✨ 根据「${escHtml(tagStr)}」生成了 ${titles.length} 本</span>
      </div>
      ${titles.map((title, i) => {
        const key = _regNovelClick(title, [tagStr, protagHint].join(' · '), cat.grad, cat.emoji, catKey);
        const gradients = [
          'linear-gradient(135deg,#a8e8d8,#4fb8b0)',
          'linear-gradient(135deg,#a8d8f8,#4f90d0)',
          'linear-gradient(135deg,#d8a8f8,#9060d0)',
          'linear-gradient(135deg,#f8d8a8,#d09040)',
          'linear-gradient(135deg,#f8a8c8,#d04080)',
          'linear-gradient(135deg,#a8f8c8,#20a060)',
          'linear-gradient(135deg,#f8f8a8,#c0a820)',
          'linear-gradient(135deg,#c8a8f8,#7040b0)',
          'linear-gradient(135deg,#f8c8a8,#c06030)',
          'linear-gradient(135deg,#a8c8f8,#4060b0)',
        ];
        const grad = gradients[i % gradients.length];
        return `
          <div class="ns-result-card" onclick="_openNovelByKey('${key}')">
            <div style="display:flex;align-items:center;gap:12px;padding:12px 14px;">
              <div style="width:52px;height:66px;border-radius:8px;background:${grad};flex-shrink:0;box-shadow:0 3px 10px rgba(0,0,0,0.15);position:relative;">
                <span style="position:absolute;bottom:4px;left:0;right:0;text-align:center;font-size:8px;color:rgba(255,255,255,0.85);font-weight:700;">AI生成</span>
              </div>
              <div style="flex:1;min-width:0;">
                <div style="font-size:15px;font-weight:800;color:var(--text);margin-bottom:4px;">《${escHtml(title)}》</div>
                <div style="font-size:11px;color:var(--primary);margin-bottom:6px;">${escHtml(nsState.tags.slice(0,4).join(' · '))}</div>
                <div style="display:flex;align-items:center;gap:6px;">
                  <span style="font-size:10px;background:rgba(79,184,176,0.12);color:var(--accent);padding:2px 7px;border-radius:8px;font-weight:600;">AI智能</span>
                  <span style="font-size:10px;background:rgba(79,184,176,0.08);color:var(--text2);padding:2px 7px;border-radius:8px;">${protagHint}</span>
                </div>
              </div>
              <span style="font-size:16px;color:var(--primary2);">›</span>
            </div>
          </div>`;
      }).join('')}`;
  } catch(e) {
    if (loading) loading.style.display = 'none';
    if (btn) btn.style.display = 'block';
    if (results) results.innerHTML = `<div style="text-align:center;padding:30px;color:var(--text2);">生成失败：${escHtml(e.message)}</div>`;
  }
}

