import { useEffect, useRef, useState } from "react";

const LENOVO_SUPER_CORE_LONG_IMAGE = "/works-carousel/imgs/lenovo-super-core-carnival-long.avif?v=works-remove-music-20261227-14";
const LENOVO_SUPER_CORE_COVER_IMAGE = "/works-carousel/imgs/lenovo-super-core-carnival-kv.jpg?v=works-remove-music-20261227-14";
const LENOVO_SUPER_CORE_RESOURCES_LONG_IMAGE = "/works-carousel/imgs/lenovo-super-core-resources-long.avif?v=works-remove-music-20261227-14";
const LENOVO_SUPER_CORE_RESOURCES_COVER_IMAGE = "/works-carousel/imgs/lenovo-super-core-resources-cover.jpg?v=works-remove-music-20261227-14";
const LENOVO_SUPER_CORE_OTHER_CAMPAIGN_LONG_IMAGE = "/works-carousel/imgs/lenovo-super-core-other-campaign-long.avif?v=works-remove-music-20261227-14";
const LENOVO_SUPER_CORE_OTHER_BANNER_LONG_IMAGE = "/works-carousel/imgs/lenovo-super-core-other-banner-long.avif?v=works-remove-music-20261227-14";
const LENOVO_SUPER_CORE_OTHER_POSTER_LONG_IMAGE = "/works-carousel/imgs/lenovo-super-core-other-poster-long.avif?v=works-remove-music-20261227-14";
const TAIZI_REVAMPED_LONG_IMAGE = "/works-carousel/imgs/kuaishou-taizi-revamp-long.avif?v=works-remove-music-20261227-14";
const TAIZI_REVAMPED_COVER_IMAGE = "/works-carousel/imgs/kuaishou-taizi-revamp-cover.jpg?v=works-remove-music-20261227-14";
const KUAISHOU_1024_REVAMPED_LONG_IMAGE = "/works-carousel/imgs/kuaishou-1024-revamp-long.avif?v=works-remove-music-20261227-14";
const KUAISHOU_1024_REVAMPED_COVER_IMAGE = "/works-carousel/imgs/kuaishou-1024-revamp-cover.jpg?v=works-remove-music-20261227-14";
const LENOVO_SUPER_CORE_OTHER_COVER_IMAGE = "/works-carousel/imgs/lenovo-super-core-other-materials-cover.jpg?v=works-remove-music-20261227-14";
const ISC_AI_LANDED_PHOTO1_LONG_IMAGE = "/works-carousel/imgs/isc-ai-2026-landed-v2-long.avif?v=works-remove-music-20261227-14";
const ISC_AI_LANDED_PHOTO1_COVER_IMAGE = "/works-carousel/imgs/isc-ai-2026-landed-v2-cover.jpg?v=works-remove-music-20261227-14";
const ISC_AI_SANDBOX_PHOTO2_LONG_IMAGE = "/works-carousel/imgs/isc-ai-2026-sandbox-v2-long.avif?v=works-remove-music-20261227-14";
const ISC_AI_SANDBOX_PHOTO2_COVER_IMAGE = "/works-carousel/imgs/isc-ai-2026-sandbox-v2-cover.jpg?v=works-remove-music-20261227-14";
const ISC_AI_SCIENCE_PHOTO3_LONG_IMAGE = "/works-carousel/imgs/isc-ai-2026-science-v2-long.avif?v=works-remove-music-20261227-14";
const ISC_AI_SCIENCE_PHOTO3_COVER_IMAGE = "/works-carousel/imgs/isc-ai-2026-science-v2-cover.jpg?v=works-remove-music-20261227-14";
const DIDI_MARKETING_PHOTO4_LONG_IMAGE = "/works-carousel/imgs/didi-marketing-v2-long.avif?v=works-remove-music-20261227-14";
const DIDI_MARKETING_PHOTO4_COVER_IMAGE = "/works-carousel/imgs/didi-marketing-v2-cover.jpg?v=works-remove-music-20261227-14";
const LENOVO_SUPER_CORE_OTHER_LONG_IMAGES = [
  LENOVO_SUPER_CORE_OTHER_BANNER_LONG_IMAGE,
  LENOVO_SUPER_CORE_OTHER_CAMPAIGN_LONG_IMAGE,
  LENOVO_SUPER_CORE_OTHER_POSTER_LONG_IMAGE,
];
const ONLINE_MATERIALS_LONG_IMAGE = "/works-carousel/imgs/other-materials-long.avif?v=works-remove-music-20261227-14";
const OFFLINE_MATERIALS_LONG_IMAGE = "/works-carousel/imgs/ecommerce-long.avif?v=isc-ai-2026-offline-11-15";
const OFFLINE_MATERIALS_EXTRA_LONG_IMAGE = "/works-carousel/imgs/h5-long.avif?v=isc-ai-2026-offline-extra-11-15";
const SANDBOX_LANDED_LONG_IMAGE = "/works-carousel/imgs/h5-banner.avif?v=isc-ai-2026-sandbox-landed-11-15";
const ISC_AI_LANDED_LONG_IMAGE = "/works-carousel/imgs/security-education-long.avif?v=isc-ai-2026-11-12";
const ISC_AI_SANDBOX_CARD_IMAGE = "/works-carousel/imgs/security-sandbox-long.avif?v=isc-ai-2026-sandbox-11-12-2";
const ISC_AI_SANDBOX_LONG_IMAGE = "/works-carousel/imgs/security-sandbox-long.avif?v=isc-ai-2026-sandbox-11-12-2";
const ISC_AI_SCIENCE_LONG_IMAGE = "/works-carousel/imgs/360-security-long.avif?v=isc-ai-2026-science-11-12";
const DIDI_SPRING_LONG_IMAGE = "/works-carousel/imgs/ai-race-long.avif?v=isc-ai-2026-didi-spring-11-15";
const DIDI_MARKETING_LONG_IMAGE = "/works-carousel/imgs/ai-support-long.avif?v=isc-ai-2026-didi-marketing-11-15";
const AIGC_PORTAL_COVER_IMAGE = "/works-carousel/imgs/aigc-portal-v2-cover.jpg?v=aigc-covers-restore-20261227-25";
const AIGC_PORTAL_LONG_IMAGE = "/works-carousel/imgs/aigc-portal-v2-long.avif?v=works-remove-music-20261227-14";
const AIGC_MUSIC_COVER_IMAGE = "/works-carousel/imgs/aigc-music-future-cover.jpg?v=works-remove-music-20261227-14";
const AIGC_MUSIC_LONG_IMAGE = AIGC_MUSIC_COVER_IMAGE;
const AIGC_FESTIVAL_COVER_IMAGE = "/works-carousel/imgs/aigc-festival-v2-cover.jpg?v=aigc-covers-restore-20261227-25";
const AIGC_FESTIVAL_LONG_IMAGE = "/works-carousel/imgs/aigc-festival-v2-long.avif?v=works-remove-music-20261227-14";
const AIGC_BRAZIL_COVER_IMAGE = "/works-carousel/imgs/aigc-brazil-v2-cover.jpg?v=aigc-covers-restore-20261227-25";
const AIGC_BRAZIL_LONG_IMAGE = "/works-carousel/imgs/aigc-brazil-v2-long.avif?v=works-remove-music-20261227-14";
const AIGC_QIXI_COVER_IMAGE = "/works-carousel/imgs/aigc-qixi-cover.jpg?v=aigc-covers-restore-20261227-25";
const AIGC_QIXI_LONG_IMAGE = "/works-carousel/imgs/operation-night-long.avif?v=isc-ai-2026-aigc-qixi-11-15";
const AIGC_IP_COVER_IMAGE = "/works-carousel/imgs/aigc-ip-cover.jpg?v=aigc-covers-restore-20261227-25";
const AIGC_IP_LONG_IMAGE = "/works-carousel/imgs/kuai-insert-2.avif?v=isc-ai-2026-aigc-ip-11-15";
const AIGC_MEITUAN_LONG_IMAGE = "/works-carousel/imgs/kuai-insert-3.png?v=isc-ai-2026-aigc-meituan-11-15";
const AIGC_VIDEO_PREVIEW = "/works-carousel/videos/aigc-video.mp4?v=works-title-font-20261121-5";
const AIGC_VIDEO_LONG_IMAGE = "/works-carousel/imgs/aigc-video-long.avif?v=works-title-font-20261121-5";
const ILLUSTRATION_LONG_IMAGE = "/works-carousel/imgs/illustration-long.avif?v=works-title-font-20261121-18";
const ILLUSTRATION_05_LONG_IMAGE = "/works-carousel/imgs/furrytaile-original-long.avif?v=brand-originals-full-20261227-26";
const FURRYTAILE_BRAND_COVER_IMAGE = "/works-carousel/imgs/furrytaile-brand-cover.jpg?v=aigc-covers-restore-20261227-25";
const FURNITURE_BRAND_LONG_IMAGE = "/works-carousel/imgs/enform-original-long.avif?v=brand-originals-full-20261227-26";
const FURNITURE_BRAND_COVER_IMAGE = "/works-carousel/imgs/enform-brand-cover.jpg?v=aigc-covers-restore-20261227-25";

// 第 4–10 页合并为一个「快手中学线上物料视觉设计」页面。
const IMGS = [
  "/works-carousel/imgs/w1.webp",
  LENOVO_SUPER_CORE_RESOURCES_COVER_IMAGE,
  LENOVO_SUPER_CORE_OTHER_COVER_IMAGE,
  "/works-carousel/imgs/kuai-insert-1.png",
  "/works-carousel/imgs/kuai-between-2-3.avif",
  ONLINE_MATERIALS_LONG_IMAGE,
  ISC_AI_LANDED_PHOTO1_COVER_IMAGE,
  ISC_AI_SANDBOX_PHOTO2_COVER_IMAGE,
  ISC_AI_SCIENCE_PHOTO3_COVER_IMAGE,
  DIDI_MARKETING_PHOTO4_COVER_IMAGE,
];

const LONG_IMAGE = LENOVO_SUPER_CORE_LONG_IMAGE;
const INSERT_SECOND_LONG_IMAGE = "/works-carousel/imgs/kuai-play-long.avif";
const INSERT_BETWEEN_TWO_THREE_LONG_IMAGE = "/works-carousel/imgs/kuai-between-2-3.avif";

// 缩略图统一显示每张长图的最上方。
const TOP_CROP_THUMBNAILS = {
  0: LENOVO_SUPER_CORE_COVER_IMAGE,
  1: LENOVO_SUPER_CORE_RESOURCES_COVER_IMAGE,
  2: LENOVO_SUPER_CORE_OTHER_COVER_IMAGE,
  3: TAIZI_REVAMPED_COVER_IMAGE,
  4: KUAISHOU_1024_REVAMPED_COVER_IMAGE,
  5: ONLINE_MATERIALS_LONG_IMAGE,
  6: ISC_AI_LANDED_PHOTO1_COVER_IMAGE,
  7: ISC_AI_SANDBOX_PHOTO2_COVER_IMAGE,
  8: ISC_AI_SCIENCE_PHOTO3_COVER_IMAGE,
  9: DIDI_MARKETING_PHOTO4_COVER_IMAGE,
};
const TOP_CROP_INDICES = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);

const BIG_TITLE = "01 实习作品设计产出";
const AIGC_SECTION_TITLE = "02 AIGC设计";
const AIGC_VIDEO_SECTION_TITLE = "03 AIGC视频";
const ILLUSTRATION_SECTION_TITLE = "04 插画设计";
const ILLUSTRATION_CARD_TITLE = "淘宝奇趣物语品牌插画设计";
const ILLUSTRATION_DETAIL =
  "通过差异化的奇趣视觉语言，淘宝奇趣物语在同类电商视觉中建立独特的识别度——既不落入精致完美的商业套路，也不流于低幼化的表面可爱。每一幅插画都是一次“奇遇”的邀请，让消费者在发现的乐趣中完成与品牌的情感连接。形成与传统电商插画的显著区隔。";
const ILLUSTRATION_05_SECTION_TITLE = "05 品牌设计";
const ILLUSTRATION_05_CARD_TITLE = "宠物品牌形象设计";
const ILLUSTRATION_05_DETAIL =
  "Furrytaile诞生于一个现代都市的温馨角落，它不仅仅是一个宠物服装品牌，更是一个关于美好、奇迹与无条件爱的造梦者。我们深信，每一只闯入我们生活的宠物，都是一个来自童话世界的精灵，它们的到来，是为了将我们的平凡日常点石成金。";
const FURNITURE_BRAND_TITLE = "家具品牌形象设计";
const FURNITURE_BRAND_DETAIL =
  "Enform 把每一件家具当成一个大号的平面设计。圆点是按钮，条纹是跑道，色块是跳格子游戏里踩上去会“啪嗒”一声的那种。我们的设计师每天在电脑上拖拽图形——然后把它们变成你真的可以坐、可以躺、可以拍一百张照的实物。图形不是装饰，图形就是功能。明亮的颜色不是幼稚，是选择不把生活过得灰扑扑。";
const AIGC_CARD_TITLE = "AIGC运营设计-【生活传送门运营视觉设计】";
const AIGC_MUSIC_TITLE = "AIGC运营设计-【汽水音乐未来音界视觉设计】";
const AIGC_FESTIVAL_TITLE = "AIGC营销设计-【双节出镜记节日营销视觉设计】";
const AIGC_BRAZIL_TITLE = "AIGC营销设计-【巴西复活节促销活动】";
const AIGC_QIXI_TITLE = "AIGC营销活动设计-【抖音七夕好礼季设计】";
const AIGC_IP_TITLE = "AIGC人物IP设计-【人物IP设计·Die Die】";
const AIGC_MEITUAN_TITLE = "AIGC界面视觉设计-【美团年度报告界面视觉设计】";
const AIGC_VIDEO_TITLE = "AIGC视频设计-【回声追捕】";
const AIGC_VIDEO_DETAIL =
  '本片以"记忆清洗"为核心设定，追问一个命题：如果记忆可以被删除，"你"还是"你"吗？';
const SMALL_TITLE = "联想超核社区粉丝嘉年华活动设计";
const LENOVO_SUPER_CORE_RESOURCES_TITLE = "联想超核社区APP端徽章及头像框设计";
const LENOVO_SUPER_CORE_OTHER_TITLE = "联想超核社区其他视觉物料设计";
const INSERT_SECOND_TITLE = "台子已搭好，老铁快来玩";
const INSERT_BETWEEN_TWO_THREE_TITLE = "快手1024嘉年华活动视觉设计";
const ONLINE_MATERIALS_TITLE = "快手中学线上物料视觉设计";
const OFFLINE_MATERIALS_TITLE = "快手中学线下物料设计";
const OFFLINE_MATERIALS_EXTRA_TITLE = "第十四届互联网安全大会（已落地）";
const SANDBOX_LANDED_TITLE = "第十四届互联网安全大会沙盒活动（已落地）";
const ISC_AI_LANDED_TITLE = "360实习作品（已落地版）";
const ISC_AI_SANDBOX_TITLE = "第十四届互联网安全大会（沙盒活动）";
const ISC_AI_SCIENCE_TITLE = "第十四届互联网安全大会（人物海报设计）";
const DIDI_SPRING_TITLE = "滴滴春节类视觉设计";
const DIDI_MARKETING_TITLE = "滴滴营销类视觉设计";

const DETAIL_TEXT =
  '联想超核社区作为品牌核心粉丝阵地，需通过一场线上线下联动的粉丝嘉年华，沉淀用户情感、提升社区活跃度与品牌归属感。本项目围绕 "超核有为，共赴热爱" 主题，面向社区核心粉丝及潜在用户，打造视觉统一、氛围沉浸的活动整体设计，涵盖主 KV、视觉延展与活动物料，强化社群凝聚力与品牌年轻科技调性。';
const LENOVO_SUPER_CORE_OTHER_DETAIL_TEXT = "海报设计+长图设计+banner设计";
const INSERT_SECOND_DETAIL_TEXT =
  "台子已搭好，老铁快来玩——是快手面向平台全体用户发起的社交互动项目，旨在通过低门槛的参与机制与强互动的社交场景，进一步激活快手社区的连接活力，强化“真实、平等、有人味儿”的平台氛围。";
const INSERT_BETWEEN_TWO_THREE_DETAIL_TEXT =
  "快手长期将技术创新作为核心驱动力，围绕 1024 程序员节打造了全员参与的 “1024 嘉年华” 系列活动。2026 年嘉年华由快手中学、快手文化联合举办，以“持续创造”为主题，旨在让 AI 成为每位快手人的创新生产力，通过线上线下联动，覆盖技术与非技术员工，营造 “人人皆可创造” 的组织氛围。";
const ONLINE_MATERIALS_DETAIL_TEXT = "长图H5，banner，主视觉KV，PPT模版，文档doc，kim徽章";
const OFFLINE_MATERIALS_DETAIL_TEXT = "易拉宝，手举牌，横幅，指引牌";
const OFFLINE_MATERIALS_EXTRA_DETAIL_TEXT =
  "第十四届互联网安全大会（ISC.AI 2026）于2026年6月24日在北京国家会议中心开幕。大会以“智能体颠覆安全”为年度主题，由中国互联网协会、中国人工智能学会、中国软件行业协会、东方企业创新发展中心、360互联网安全中心及ISC.AI大会组委会联合主办专业且具科技感的视觉系统。设计应诠释智能体成为自主决策者后对安全逻辑的重塑，通过主视觉与物料体现数据流、神经网络等元素，区分AI应用、安全、人才三大板块，色彩以科技蓝紫为主、橙红点缀对抗感，并兼顾沉浸式体验展的空间方案。";
const ISC_AI_LANDED_DETAIL_TEXT =
  "第十四届互联网安全大会（ISC.AI 2026）于2026年6月24日在北京国家会议中心开幕。大会以“智能体颠覆安全”为年度主题，由中国互联网协会、中国人工智能学会、中国软件行业协会、东方企业创新发展中心、360互联网安全中心及ISC.AI大会组委会联合主办专业且具科技感的视觉系统。设计应诠释智能体成为自主决策者后对安全逻辑的重塑，通过主视觉与物料体现数据流、神经网络等元素，区分AI应用、安全、人才三大板块，色彩以科技蓝紫为主、橙红点缀对抗感，并兼顾沉浸式体验展的空间方案。";
const ISC_AI_SANDBOX_DETAIL_TEXT =
  "AI 智能体技术快速发展，数字安全行业迎来变革，大量创新项目缺少展示与产业对接平台。作为 ISC.AI 2026 大会核心配套赛事，创新独角兽沙盒大赛依托 360 产业生态，面向创业团队与高校学生，搭建开放创新试验平台，发掘 AI 安全与智能体创新项目，提供路演、专家评审、产业资本对接机会，总决赛于国家会议中心主大会现场举办。";
const ISC_AI_SCIENCE_DETAIL_TEXT = "人物海报设计需求";
const DIDI_SPRING_DETAIL_TEXT =
  "2026年春节，滴滴海外出行业务面向中国出境游客推出“春节出国游”促销活动，覆盖东南亚、澳新等12个国家。本次活动的视觉层面承载“新客打车1折起”的核心利益点，并应用于H5活动页、社交媒体海报等触点。";
const AIGC_PORTAL_DETAIL_TEXT =
  "本次主视觉设计以「生活传送门」为核心概念，以每个参与品牌的既有超级符号作为画面演绎的核心资产，为多品牌联动的电商大促活动构建“统一框架下的品牌超级符号展演”。项目围绕“一扇门，万种生活”的总主张，让每个品牌的超级符号在“传送门”的统一框架中各自绽放，实现“品牌符号即场景，符号即叙事”的设计目标。";
const AIGC_MUSIC_DETAIL_TEXT =
  "随着年轻用户对音乐体验需求不断升级，汽水音乐希望突破传统音乐场景，通过创新视觉体验强化年轻化、潮流化的品牌认知。本项目以「未来音界」为主题，将音乐与未来科技融合，构建一个由声音驱动的未来音乐宇宙。设计以汽水品牌logo将声波、数字粒子、液态玻璃、未来空间等视觉元素结合，把无形的音乐转化为可视化的未来能量，打造具有沉浸感与科技感的活动视觉体验。通过建立统一的未来视觉体系，延展至活动KV、H5页面、开屏海报、互动组件等多场景物料，强化汽水音乐年轻、创新、探索未来的品牌形象。";
const AIGC_FESTIVAL_DETAIL_TEXT =
  "以中秋、国庆双节为时间节点，以“中国城市到国外目的地”为空间线索，打造一套可玩、可收集、可分享的跨国出游营销设计。首发线路为成都 × 新加坡，后续可扩展至北京 × 英国、北京 × 韩国等组合。";
const AIGC_BRAZIL_DETAIL_TEXT =
  "本项目为2026年巴西复活节线上促销活动的视觉设计，服务于中国出海电商/品牌在巴西市场的本地化营销。活动目标是在巴西复活节这一年度最重要的巧克力销售节点，通过高折扣力度和限时紧迫感，驱动巴西消费者完成购买转化。";
const AIGC_QIXI_DETAIL_TEXT =
  "七夕作为中国传统浪漫节日，是品牌开展情感营销与礼赠消费的重要节点。抖音商城围绕“表达爱意、传递心意”的节日需求，打造七夕主题活动，通过视觉设计营造浪漫氛围，提升用户参与感与购物体验。设计通过融合传统七夕文化元素与现代潮流审美，将“鹊桥相会”的浪漫意象进行年轻化演绎，营造温暖、甜蜜、轻松的节日氛围。";
const AIGC_IP_DETAIL_TEXT =
  "本项目突破传统穿搭类IP单一审美展示的创作局限，摒弃固化人设、固定造型的传统IP塑造模式，以当代Z世代青年情绪心理为核心切入点，构建“情绪赋能穿搭、造型诠释人格”的全新视觉表达体系，实现穿搭美学与青年情绪价值的深度融合，区别于市场同质化潮流IP。本项目打造专属年轻群体的百变情绪穿搭IP叠叠，打破传统单一人物人设的局限，以“情绪决定穿搭，穿搭诠释自我”为核心，将年轻人常见的焦虑、松弛、叛逆、温柔、社恐、自愈等多元情绪，与不同风格的穿搭造型深度绑定。";
const AIGC_MEITUAN_DETAIL_TEXT =
  "你的2026，不是被记录的，是被你一颗一颗拼出来的。选拼豆，不是选一个“好看的设计风格”，而是选一种用户本来就熟悉、就有好感、就愿意主动分享的视觉语言。年度报告用拼豆来呈现，用户第一眼就能认出——“这是我正在玩的东西”。";
const DIDI_MARKETING_DETAIL_TEXT =
  "项目为滴滴春节及春季系列营销视觉，覆盖乘客、司机双端多业务。统一使用 3D 卡通风格，根据春节、春日不同场景搭建画面，突出优惠权益，兼顾系列感与单品差异化，适配线上多渠道投放，拉动活动转化";

const setupWorksTitleAnimation = (
  doc,
  win,
  { carouselId, indexText, mainText, tailText = "", ariaLabel }
) => {
  const heading = doc.querySelector(`#${carouselId} .text-before h2`);
  if (!heading || heading.dataset.animatedTitle === "1") return;
  const gsap = win.gsap;
  if (!gsap) return;
  if (carouselId === "carousel_1" && doc.fonts) {
    const fontSpec = '800 16px "Alibaba PuHuiTi 3"';
    if (!doc.fonts.check(fontSpec)) {
      doc.fonts.load(fontSpec).catch(() => {});
      return;
    }
  }

  heading.dataset.animatedTitle = "1";
  heading.setAttribute("aria-label", ariaLabel);

  const makeChars = (text) => {
    const fragment = doc.createDocumentFragment();
    Array.from(text).forEach((char) => {
      const mask = doc.createElement("span");
      mask.className = "works-title-char-mask";
      const inner = doc.createElement("span");
      inner.className = "works-title-char";
      inner.textContent = char;
      mask.appendChild(inner);
      fragment.appendChild(mask);
    });
    return fragment;
  };

  heading.innerHTML = "";
  heading.classList.add("works-title-animated");
  const stage = doc.createElement("span");
  stage.className = "works-title-stage";
  const purple = doc.createElement("span");
  purple.className = "works-title-purple";
  purple.setAttribute("aria-hidden", "true");
  const index = doc.createElement("span");
  index.className = "works-title-index";
  index.textContent = indexText;
  const main = doc.createElement("span");
  main.className = "works-title-main";
  main.appendChild(makeChars(mainText));
  const tail = doc.createElement("span");
  tail.className = "works-title-tail";
  tail.appendChild(makeChars(tailText));
  stage.append(purple, index, main);
  if (tailText) stage.appendChild(tail);
  heading.appendChild(stage);

  const mainChars = [...main.querySelectorAll(".works-title-char")];
  const tailChars = [...tail.querySelectorAll(".works-title-char")];
  let timeline = null;
  let resting = false;

  const measure = () => {
    const fontSize = parseFloat(win.getComputedStyle(main).fontSize) || 42;
    const padX = fontSize * 0.28;
    const padY = fontSize * 0.12;
    const startCenterX = main.offsetLeft + main.offsetWidth / 2;
    const purpleStartWidth = index.offsetWidth + padX * 2;
    return {
      indexShift:
        startCenterX - (index.offsetLeft + index.offsetWidth / 2),
      purpleStartX: startCenterX - purpleStartWidth / 2,
      purpleStartY: index.offsetTop - padY,
      purpleStartWidth,
      purpleStartHeight: index.offsetHeight + padY * 2,
      purpleEndX: main.offsetLeft - padX,
      purpleEndY: main.offsetTop - padY,
      purpleEndWidth:
        (tailText ? tail.offsetLeft + tail.offsetWidth : main.offsetLeft + main.offsetWidth) -
        main.offsetLeft +
        padX * 2,
      purpleEndHeight: main.offsetHeight + padY * 2,
    };
  };

  const reset = () => {
    timeline?.kill();
    timeline = null;
    resting = false;
    const box = measure();
    gsap.set(index, { x: box.indexShift, color: "#ffffff" });
    gsap.set(purple, {
      x: box.purpleStartX,
      y: box.purpleStartY,
      width: box.purpleStartWidth,
      height: box.purpleStartHeight,
      opacity: 1,
    });
    gsap.set(mainChars, { yPercent: 115, opacity: 0 });
    gsap.set(tailChars, { yPercent: 115, opacity: 0 });
  };

  const play = () => {
    if (heading.dataset.played === "1" || timeline) return;
    reset();
    const box = measure();
    timeline = gsap.timeline({
      onComplete: () => {
        heading.dataset.played = "1";
        timeline = null;
        resting = true;
      },
    });
    timeline
      .to(index, { x: 0, color: "#111111", duration: 0.72, ease: "power3.out" }, 0)
      .to(
        purple,
        {
          x: box.purpleEndX,
          y: box.purpleEndY,
          width: box.purpleEndWidth,
          height: box.purpleEndHeight,
          duration: 0.82,
          ease: "back.out(1.25)",
        },
        0,
      )
      .to(
        mainChars,
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.028,
          ease: "back.out(1.65)",
        },
        0.18,
      )
      .to(
        tailChars,
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.68,
          stagger: 0.028,
          ease: "back.out(1.65)",
        },
        0.48,
      );
  };

  const setVisible = (visible) => {
    if (visible) {
      play();
      return;
    }
    if (timeline || resting || heading.dataset.played === "1") {
      heading.dataset.played = "0";
      reset();
    }
  };

  reset();
  win.__worksTitleSync = win.__worksTitleSync || {};
  win.__worksTitleSync[carouselId] = ({ frameTop, viewportHeight }) => {
    const carousel = heading.closest(".carousel");
    if (!carousel) return;
    const localTop = carousel.getBoundingClientRect().top;
    const top = frameTop + localTop;
    const visible = top < viewportHeight * 0.78 && top > viewportHeight * -0.45;
    setVisible(visible);
  };
};

const syncWorksTitleVisibility = (frame) => {
  if (!frame) return;
  try {
    const doc = frame.contentDocument;
    const win = frame.contentWindow;
    const controls = win?.__worksTitleSync;
    if (!doc || !controls || typeof controls !== "object") return;

    const frameRect = frame.getBoundingClientRect();
    Object.values(controls).forEach((syncTitle) => {
      if (typeof syncTitle === "function") {
        syncTitle({ frameTop: frameRect.top, viewportHeight: window.innerHeight });
      }
    });
  } catch (e) {}
};

const SLIDE_TITLES = [
  SMALL_TITLE,
  LENOVO_SUPER_CORE_RESOURCES_TITLE,
  LENOVO_SUPER_CORE_OTHER_TITLE,
  INSERT_SECOND_TITLE,
  INSERT_BETWEEN_TWO_THREE_TITLE,
  ONLINE_MATERIALS_TITLE,
  OFFLINE_MATERIALS_EXTRA_TITLE,
  SANDBOX_LANDED_TITLE,
  ISC_AI_SCIENCE_TITLE,
  DIDI_MARKETING_TITLE,
];
const SLIDE_DETAILS = [
  DETAIL_TEXT,
  "",
  LENOVO_SUPER_CORE_OTHER_DETAIL_TEXT,
  INSERT_SECOND_DETAIL_TEXT,
  INSERT_BETWEEN_TWO_THREE_DETAIL_TEXT,
  ONLINE_MATERIALS_DETAIL_TEXT,
  OFFLINE_MATERIALS_EXTRA_DETAIL_TEXT,
  ISC_AI_SANDBOX_DETAIL_TEXT,
  ISC_AI_SCIENCE_DETAIL_TEXT,
  DIDI_MARKETING_DETAIL_TEXT,
];
const SLIDE_LONG_IMAGES = [
  LONG_IMAGE,
  LENOVO_SUPER_CORE_RESOURCES_LONG_IMAGE,
  LENOVO_SUPER_CORE_OTHER_LONG_IMAGES,
  TAIZI_REVAMPED_LONG_IMAGE,
  KUAISHOU_1024_REVAMPED_LONG_IMAGE,
  ONLINE_MATERIALS_LONG_IMAGE,
  ISC_AI_LANDED_PHOTO1_LONG_IMAGE,
  ISC_AI_SANDBOX_PHOTO2_LONG_IMAGE,
  ISC_AI_SCIENCE_PHOTO3_LONG_IMAGE,
  DIDI_MARKETING_PHOTO4_LONG_IMAGE,
];


/* 第三页：作品展示（原版滚动轮播，iframe 承载）
   在不动原代码结构的前提下：替换第一模块图片 / 标题 / 正文 / 按钮，并支持点击看长图 */
export default function WorksShowcase() {
  const frameRef = useRef(null);
  const sectionRef = useRef(null);
  const [activeCarousel, setActiveCarousel] = useState(null);
  const [longImg, setLongImg] = useState(null);
  const [longVideo, setLongVideo] = useState(null);
  const [longCloseSide, setLongCloseSide] = useState("left");
  const restoreRef = useRef({ slideIndex: 0, scrollY: 0 });

  useEffect(() => {
    const sync = () => {
      const frame = frameRef.current;
      if (!frame) return;
      try {
        const doc = frame.contentDocument;
        const w = frame.contentWindow;
        if (!doc || !w) return;

        // 1) 关闭三个模块的拖动
        (w.__swipers || []).forEach((sw) => {
          try {
            sw.allowTouchMove = false;
            sw.params.allowTouchMove = false;
          } catch (e) {}
        });

        // 2) 压掉第一个模块的 pin-spacer，并只开放「点击查看」按钮的鼠标交互
        if (!doc.getElementById("mod-gap-fix")) {
          const st = doc.createElement("style");
          st.id = "mod-gap-fix";
          st.textContent = `
            .pin-spacer[class*="pin-carousel_1"] { height:auto !important; min-height:0 !important; padding:0 !important; margin:0 !important; }
            .main-content > .dummy-block { display:none !important; }
            .resources-layer { display:none !important; }
            #carousel_1 .swiper-slide.no-interaction .cta-button,
            #carousel_1 .swiper-slide.no-interaction .cta-button *,
            #carousel_2 .swiper-slide.no-interaction .cta-button,
            #carousel_2 .swiper-slide.no-interaction .cta-button *,
            #carousel_3 .swiper-slide.no-interaction .cta-button,
            #carousel_3 .swiper-slide.no-interaction .cta-button * { pointer-events:auto !important; }
            #carousel_2 .swiper-navigation-container,
            #carousel_2 .swiper-pagination-container,
            #carousel_3 .swiper-navigation-container,
            #carousel_3 .swiper-pagination-container { display:none !important; }

            .cta-button .text {
              font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", sans-serif !important;
              font-size: 13px !important;
              font-weight: 500 !important;
              line-height: 1.5 !important;
              letter-spacing: 0.04em !important;
              text-transform: none !important;
              white-space: nowrap !important;
              word-break: keep-all !important;
              font-variant-ligatures: none !important;
              font-feature-settings: "liga" 0, "clig" 0 !important;
              -webkit-font-smoothing: antialiased;
            }
          `;
          doc.head.appendChild(st);
        }

        // iframe 已开放鼠标事件；统一把滚轮交给外层页面，避免在作品页上下滑动卡住
        if (!w.__worksWheelForwarded) {
          w.__worksWheelForwarded = true;
          let frameRequest = 0;
          let pendingDelta = 0;
          const flushWheel = () => {
            frameRequest = 0;
            if (!pendingDelta) return;
            window.scrollBy({ top: pendingDelta, left: 0, behavior: "auto" });
            pendingDelta = 0;
          };
          w.addEventListener(
            "wheel",
            (ev) => {
              ev.preventDefault();
              ev.stopImmediatePropagation();
              const unit = ev.deltaMode === 1 ? 16 : ev.deltaMode === 2 ? w.innerHeight : 1;
              pendingDelta += ev.deltaY * unit;
              if (!frameRequest) frameRequest = window.requestAnimationFrame(flushWheel);
            },
            { capture: true, passive: false }
          );
        }

        const first = doc.querySelector("#carousel_1");

        // 3) 第一模块图片（只做一次，移除 <source> 让 img.src 生效）
        if (first && !first.dataset.imgsDone) {
          first.dataset.imgsDone = "1";
          const wrap = first.querySelector(".swiper-wrapper") || first;
          let slides = [...first.querySelectorAll(".swiper-slide")];

          // 以第一张快手卡片为模板，把新照片插在第一张和第二张之间
          if (slides.length && slides.length < IMGS.length) {
            const template = slides[0].cloneNode(true);
            const anchor = slides[1] || null;
            const missing = IMGS.length - slides.length;
            for (let i = 0; i < missing; i += 1) {
              wrap.insertBefore(template.cloneNode(true), anchor);
            }
            slides = [...first.querySelectorAll(".swiper-slide")];
          }

          if (slides.length > IMGS.length) {
            slides.slice(IMGS.length).forEach((sl) => sl.remove());
            slides = slides.slice(0, IMGS.length);
          }

          slides.forEach((sl, i) => {
            sl.querySelectorAll("source").forEach((so) => so.remove());
            const im = sl.querySelector("img");
            if (im && IMGS[i]) {
              im.removeAttribute("srcset");
              im.src = TOP_CROP_THUMBNAILS[i] || IMGS[i];
              im.alt = SLIDE_TITLES[i] ?? SMALL_TITLE;
              if (TOP_CROP_INDICES.has(i)) {
                im.style.objectPosition = "50% 0%";
              } else {
                im.style.removeProperty("object-position");
              }
            }
          });

          const sw = (w.__swipers || [])[0];
          if (sw && sw.update) sw.update();
        }

        // 4) 文字与按钮：原页面 JS 会覆盖，所以每次同步都重写
        if (first) {
          const h2 = first.querySelector(".text-before h2");
          if (h2 && h2.dataset.animatedTitle !== "1" && h2.textContent !== BIG_TITLE) h2.textContent = BIG_TITLE;
          if (h2 && h2.dataset.animatedTitle !== "1") {
            setupWorksTitleAnimation(doc, w, {
              carouselId: "carousel_1",
              indexText: "01",
              mainText: "实习作品",
              tailText: "设计产出",
              ariaLabel: BIG_TITLE,
            });
          }
          syncWorksTitleVisibility(frame);

          first.querySelectorAll("h3.title").forEach((el, i) => {
            const title = SLIDE_TITLES[i] ?? SMALL_TITLE;
            if (el.textContent !== title) el.textContent = title;
          });

          first.querySelectorAll(".card-text p").forEach((el, i) => {
            const text = SLIDE_DETAILS[i] ?? DETAIL_TEXT;
            if (text) {
              if (el.textContent !== text) el.textContent = text;
              el.style.display = "";
              el.style.fontSize = "0.82em";
              el.style.lineHeight = "1.85";
              el.style.textAlign = "justify";
              el.style.textJustify = "inter-ideograph";
              el.style.marginBottom = "1.6rem";
            } else {
              if (el.textContent) el.textContent = "";
              el.style.display = "none";
              el.style.marginBottom = "0";
            }
          });

          first.querySelectorAll(".cta-button").forEach((el, i) => {
            if (el.textContent !== "点击查看") el.textContent = "点击查看";
            el.style.marginTop = "1.1rem";
            el.style.pointerEvents = "auto";
            const imageConfig = SLIDE_LONG_IMAGES[i] ?? LONG_IMAGE;
            el.dataset.longImage = Array.isArray(imageConfig) ? imageConfig[0] : imageConfig;
            el.dataset.slideIndex = String(i);
            el.dataset.managed = "1";
            if (Array.isArray(imageConfig)) {
              el.dataset.longImages = JSON.stringify(imageConfig);
            } else if (el.dataset.longImages) {
              delete el.dataset.longImages;
            }
            el.setAttribute("href", "#");
          });
        }

        // 第二个模块：02 AIGC设计，沿用第一个模块的版式和白底灰卡样式
        const second = doc.querySelector("#carousel_2");
        if (second) {
          second.style.setProperty("--media-aspect-ratio", "8 / 5");
          second.style.background = "#fff";
          second.style.paddingBlock = "0";

          second.querySelectorAll(".swiper-navigation-container, .swiper-pagination-container").forEach((el) => el.remove());

          const h2 = second.querySelector(".text-before h2");
          if (h2 && h2.dataset.animatedTitle !== "1" && h2.textContent !== AIGC_SECTION_TITLE) {
            h2.textContent = AIGC_SECTION_TITLE;
          }
          if (h2 && h2.dataset.animatedTitle !== "1") {
            setupWorksTitleAnimation(doc, w, {
              carouselId: "carousel_2",
              indexText: "02",
              mainText: "AIGC设计",
              ariaLabel: AIGC_SECTION_TITLE,
            });
          }
          syncWorksTitleVisibility(frame);

          const cards = [
            {
              title: AIGC_CARD_TITLE,
              text: AIGC_PORTAL_DETAIL_TEXT,
              cover: AIGC_PORTAL_COVER_IMAGE,
              image: AIGC_PORTAL_LONG_IMAGE,
            },
            {
              title: AIGC_FESTIVAL_TITLE,
              text: AIGC_FESTIVAL_DETAIL_TEXT,
              cover: AIGC_FESTIVAL_COVER_IMAGE,
              image: AIGC_FESTIVAL_LONG_IMAGE,
            },
            {
              title: AIGC_BRAZIL_TITLE,
              text: AIGC_BRAZIL_DETAIL_TEXT,
              cover: AIGC_BRAZIL_COVER_IMAGE,
              image: AIGC_BRAZIL_LONG_IMAGE,
            },
            {
              title: AIGC_QIXI_TITLE,
              text: AIGC_QIXI_DETAIL_TEXT,
              cover: AIGC_QIXI_COVER_IMAGE,
              image: AIGC_QIXI_LONG_IMAGE,
            },
            {
              title: AIGC_IP_TITLE,
              text: AIGC_IP_DETAIL_TEXT,
              cover: AIGC_IP_COVER_IMAGE,
              image: AIGC_IP_LONG_IMAGE,
            },
            {
              title: AIGC_MEITUAN_TITLE,
              text: AIGC_MEITUAN_DETAIL_TEXT,
              image: AIGC_MEITUAN_LONG_IMAGE,
            },
          ];

          let slides = [...second.querySelectorAll(".swiper-slide")];
          if (slides.length > cards.length) {
            slides.slice(cards.length).forEach((sl) => sl.remove());
            slides = slides.slice(0, cards.length);
          }

          if (slides.length < cards.length && slides[0]) {
            const wrapper = second.querySelector(".swiper-wrapper") || second;
            while (slides.length < cards.length) {
              const clone = slides[0].cloneNode(true);
              wrapper.appendChild(clone);
              slides.push(clone);
            }
          }

          slides.forEach((card, index) => {
            const data = cards[index];
            if (!data) return;

            const im = card.querySelector("img");
            if (im) {
              card.querySelectorAll("source").forEach((source) => source.remove());
              im.removeAttribute("srcset");
              im.src = data.cover || data.image;
              im.style.objectPosition = "50% 0%";
              im.alt = data.title;
            }

            const cardText = card.querySelector(".card-text");
            if (cardText) cardText.style.background = "inherit";

            const title = card.querySelector("h3.title");
            if (title && title.textContent !== data.title) title.textContent = data.title;

            const desc = card.querySelector(".card-text p");
            if (desc) {
              if (desc.textContent !== data.text) desc.textContent = data.text;
              desc.style.fontSize = "0.82em";
              desc.style.lineHeight = "1.85";
              desc.style.textAlign = "justify";
              desc.style.textJustify = "inter-ideograph";
              desc.style.marginBottom = "1.6rem";
            }

            const button = card.querySelector(".cta-button");
            if (button) {
              button.textContent = "点击查看";
              button.style.marginTop = "1.1rem";
              button.style.pointerEvents = "auto";
              button.dataset.longImage = data.image;
              button.dataset.slideIndex = String(index);
              button.dataset.managed = "1";
              button.setAttribute("href", "#");
            }
          });

          const sw2 = (w.__swipers || [])[1];
          if (sw2 && sw2.update) sw2.update();
        }

        // 第三个模块：03 AIGC视频设计，标题沿用前两个模块的动效与字体
        const third = doc.querySelector("#carousel_3");
        if (third) {
          third.style.setProperty("--media-aspect-ratio", "8 / 5");
          third.style.background = "#fff";
          third.style.paddingBlock = "0";
          third.querySelectorAll(".swiper-navigation-container, .swiper-pagination-container").forEach((el) => el.remove());

          let thirdSlides = [...third.querySelectorAll(".swiper-slide")];
          thirdSlides.slice(1).forEach((slide) => slide.remove());
          thirdSlides = thirdSlides.slice(0, 1);

          const slide = thirdSlides[0];
          if (slide) {
            const media = slide.querySelector(".media-container");
            if (media) {
              media.innerHTML = "";
              const cover = doc.createElement("img");
              cover.className = "fit-cover middle-center";
              cover.src = AIGC_VIDEO_LONG_IMAGE;
              cover.alt = "AIGC视频设计作品静态封面";
              cover.style.objectPosition = "50% 0%";
              media.appendChild(cover);
            }

            const title = slide.querySelector("h3.title");
            if (title) {
              title.textContent = AIGC_VIDEO_TITLE;
            }

            const desc = slide.querySelector(".card-text p");
            if (desc) {
              desc.textContent = AIGC_VIDEO_DETAIL;
              desc.style.fontSize = "0.82em";
              desc.style.lineHeight = "1.85";
              desc.style.textAlign = "justify";
              desc.style.textJustify = "inter-ideograph";
              desc.style.marginBottom = "1.6rem";
            }

            const button = slide.querySelector(".cta-button");
            if (button) {
              button.textContent = "点击查看";
              button.style.marginTop = "1.1rem";
              button.style.pointerEvents = "auto";
              button.dataset.longImage = AIGC_VIDEO_LONG_IMAGE;
              button.dataset.managed = "1";
              button.setAttribute("href", "#");
              if (button.dataset.videoLongBound !== "1") {
                button.dataset.videoLongBound = "1";
                button.addEventListener(
                  "click",
                  (ev) => {
                    ev.preventDefault();
                    ev.stopPropagation();
                    window.parent.postMessage(
                      {
                        type: "open-long-image",
                        src: AIGC_VIDEO_LONG_IMAGE,
                        videoSrc: AIGC_VIDEO_PREVIEW,
                        closeSide: "left",
                        carouselIndex: 2,
                        slideIndex: 0,
                      },
                      "*"
                    );
                  },
                  true
                );
              }
            }

            const referenceCard = second?.querySelector(".swiper-slide .card");
            const card = slide.querySelector(".card");
            if (referenceCard && card) {
              const targetHeight = referenceCard.getBoundingClientRect().height;
              slide.style.height = `${targetHeight}px`;
              card.style.minHeight = `${targetHeight}px`;
            }
          }

          const sw3 = (w.__swipers || [])[2];
          if (sw3 && sw3.update) sw3.update();

          const h2 = third.querySelector(".text-before h2");
          if (h2 && h2.dataset.animatedTitle !== "1" && h2.textContent !== AIGC_VIDEO_SECTION_TITLE) {
            h2.textContent = AIGC_VIDEO_SECTION_TITLE;
          }
          if (h2 && h2.dataset.animatedTitle !== "1") {
            setupWorksTitleAnimation(doc, w, {
              carouselId: "carousel_3",
              indexText: "03",
              mainText: "AIGC视频",
              ariaLabel: AIGC_VIDEO_SECTION_TITLE,
            });
          }
          syncWorksTitleVisibility(frame);
        }

        // 第四个模块：04 插画设计（单卡片，沿用前面模块的标题与卡片版式）
        const fourth = doc.querySelector("#carousel_4");
        if (fourth) {
          fourth.style.setProperty("--media-aspect-ratio", "8 / 5");
          fourth.style.background = "#fff";
          fourth.style.paddingBlock = "0";
          fourth.querySelectorAll(".swiper-navigation-container, .swiper-pagination-container").forEach((el) => el.remove());

          const slide = fourth.querySelector(".swiper-slide");
          if (slide) {
            const media = slide.querySelector(".media-container");
            if (media) {
              media.innerHTML = "";
              const cover = doc.createElement("img");
              cover.className = "fit-cover middle-center";
              cover.src = ILLUSTRATION_LONG_IMAGE;
              cover.alt = "插画设计作品静态封面";
              cover.style.objectPosition = "50% 0%";
              media.appendChild(cover);
            }

            const title = slide.querySelector("h3.title");
            if (title) title.textContent = ILLUSTRATION_CARD_TITLE;

            const desc = slide.querySelector(".card-text p");
            if (desc) {
              desc.textContent = ILLUSTRATION_DETAIL;
              desc.style.fontSize = "0.82em";
              desc.style.lineHeight = "1.85";
              desc.style.textAlign = "justify";
              desc.style.textJustify = "inter-ideograph";
              desc.style.marginBottom = "1.6rem";
            }

            const button = slide.querySelector(".cta-button");
            if (button) {
              button.textContent = "点击查看";
              button.style.marginTop = "1.1rem";
              button.style.pointerEvents = "auto";
              button.dataset.longImage = ILLUSTRATION_LONG_IMAGE;
              button.dataset.managed = "1";
              button.setAttribute("href", "#");
              if (button.dataset.illustrationBound !== "1") {
                button.dataset.illustrationBound = "1";
                button.addEventListener(
                  "click",
                  (ev) => {
                    ev.preventDefault();
                    ev.stopPropagation();
                    window.parent.postMessage(
                      {
                        type: "open-long-image",
                        src: ILLUSTRATION_LONG_IMAGE,
                        closeSide: "left",
                        carouselIndex: 3,
                        slideIndex: 0,
                      },
                      "*"
                    );
                  },
                  true
                );
              }
            }

            const referenceCard = second?.querySelector(".swiper-slide .card");
            const card = slide.querySelector(".card");
            if (referenceCard && card) {
              const targetHeight = referenceCard.getBoundingClientRect().height;
              slide.style.height = `${targetHeight}px`;
              card.style.minHeight = `${targetHeight}px`;
            }
          }

          const sw4 = (w.__swipers || [])[3];
          if (sw4 && sw4.update) sw4.update();

          const h2 = fourth.querySelector(".text-before h2");
          if (h2 && h2.dataset.animatedTitle !== "1" && h2.textContent !== ILLUSTRATION_SECTION_TITLE) {
            h2.textContent = ILLUSTRATION_SECTION_TITLE;
          }
          if (h2 && h2.dataset.animatedTitle !== "1") {
            setupWorksTitleAnimation(doc, w, {
              carouselId: "carousel_4",
              indexText: "04",
              mainText: "插画设计",
              ariaLabel: ILLUSTRATION_SECTION_TITLE,
            });
          }
          syncWorksTitleVisibility(frame);
        }

        // 第五个模块：05 插画设计（单卡片，沿用 04 的版式）
        const fifth = doc.querySelector("#carousel_5");
        if (fifth) {
          fifth.style.setProperty("--media-aspect-ratio", "8 / 5");
          fifth.style.background = "#fff";
          fifth.style.paddingBlock = "0";
          fifth.querySelectorAll(".swiper-navigation-container, .swiper-pagination-container").forEach((el) => el.remove());

          const cards = [
            {
              image: ILLUSTRATION_05_LONG_IMAGE,
              cover: FURRYTAILE_BRAND_COVER_IMAGE,
              title: ILLUSTRATION_05_CARD_TITLE,
              detail: ILLUSTRATION_05_DETAIL,
            },
            {
              image: FURNITURE_BRAND_LONG_IMAGE,
              cover: FURNITURE_BRAND_COVER_IMAGE,
              title: FURNITURE_BRAND_TITLE,
              detail: FURNITURE_BRAND_DETAIL,
            },
          ];

          [...fifth.querySelectorAll(".swiper-slide")].forEach((slide, index) => {
            const data = cards[index];
            if (!data) return;
            const media = slide.querySelector(".media-container");
            if (media) {
              media.innerHTML = "";
              const cover = doc.createElement("img");
              cover.className = "fit-cover middle-center";
              cover.src = data.cover || data.image;
              cover.alt = "品牌设计作品静态封面";
              cover.style.objectPosition = "50% 0%";
              media.appendChild(cover);
            }

            const title = slide.querySelector("h3.title");
            if (title) title.textContent = data.title;

            const desc = slide.querySelector(".card-text p");
            if (desc) {
              desc.textContent = data.detail;
              desc.style.fontSize = "0.82em";
              desc.style.lineHeight = "1.85";
              desc.style.textAlign = "justify";
              desc.style.textJustify = "inter-ideograph";
              desc.style.marginBottom = "1.6rem";
            }

            const button = slide.querySelector(".cta-button");
            if (button) {
              button.textContent = "点击查看";
              button.style.marginTop = "1.1rem";
              button.style.pointerEvents = "auto";
              button.dataset.longImage = data.image;
              button.dataset.managed = "1";
              button.setAttribute("href", "#");
              if (button.dataset.illustration05Bound !== String(index)) {
                button.dataset.illustration05Bound = String(index);
                button.addEventListener(
                  "click",
                  (ev) => {
                    ev.preventDefault();
                    ev.stopPropagation();
                    window.parent.postMessage(
                      {
                        type: "open-long-image",
                        src: data.image,
                        closeSide: "left",
                        carouselIndex: 4,
                        slideIndex: index,
                      },
                      "*"
                    );
                  },
                  true
                );
              }
            }

            const referenceCard = second?.querySelector(".swiper-slide .card");
            const card = slide.querySelector(".card");
            if (referenceCard && card) {
              const targetHeight = referenceCard.getBoundingClientRect().height;
              slide.style.height = `${targetHeight}px`;
              card.style.minHeight = `${targetHeight}px`;
            }
          });

          const sw5 = (w.__swipers || [])[4];
          if (sw5 && sw5.update) sw5.update();

          const h2 = fifth.querySelector(".text-before h2");
          if (h2 && h2.dataset.animatedTitle !== "1" && h2.textContent !== ILLUSTRATION_05_SECTION_TITLE) {
            h2.textContent = ILLUSTRATION_05_SECTION_TITLE;
          }
          if (h2 && h2.dataset.animatedTitle !== "1") {
            setupWorksTitleAnimation(doc, w, {
              carouselId: "carousel_5",
              indexText: "05",
              mainText: "品牌设计",
              ariaLabel: ILLUSTRATION_05_SECTION_TITLE,
            });
          }
          syncWorksTitleVisibility(frame);
        }

        // 5) 点击「点击查看」→ 通知外层打开长图（只綁一次）
        if (!w.__longBound) {
          w.__longBound = true;
          doc.addEventListener("click", (ev) => {
            const btn =
              ev.target && ev.target.closest && ev.target.closest("#carousel_1 .cta-button, #carousel_2 .cta-button");
            if (!btn) return;
            ev.preventDefault();
            ev.stopPropagation();
            try {
              const carouselIndex = btn.closest("#carousel_3") ? 2 : btn.closest("#carousel_2") ? 1 : 0;
              const swiper = w.__swipers?.[carouselIndex];
              const cardTitle = btn.closest(".card")?.querySelector("h3.title")?.textContent?.trim();
              const clickedIndex = Number(btn.dataset.slideIndex);
              const slideIndex = Number.isInteger(clickedIndex)
                ? clickedIndex
                : Number.isInteger(swiper?.realIndex)
                  ? swiper.realIndex
                  : 0;
              const restoreSlideIndex = Number.isInteger(swiper?.realIndex)
                ? swiper.realIndex
                : slideIndex;
              let srcs = null;
              let src = btn.dataset.longImage || LONG_IMAGE;
              if (carouselIndex === 0) {
                const imageConfig = SLIDE_LONG_IMAGES[slideIndex] ?? LONG_IMAGE;
                srcs = Array.isArray(imageConfig) ? imageConfig : null;
                src = srcs ? srcs[0] : btn.dataset.longImage || imageConfig;
              }
              const closeSide =
                cardTitle === ONLINE_MATERIALS_TITLE ||
                cardTitle === OFFLINE_MATERIALS_TITLE ||
                cardTitle === OFFLINE_MATERIALS_EXTRA_TITLE ||
                cardTitle === SANDBOX_LANDED_TITLE
                  ? "right"
                  : "left";
              window.parent.postMessage(
                {
                  type: "open-long-image",
                  src,
                  ...(srcs ? { srcs } : {}),
                  videoSrc: carouselIndex === 2 ? AIGC_VIDEO_PREVIEW : null,
                  closeSide,
                  carouselIndex,
                  slideIndex: restoreSlideIndex,
                },
                "*"
              );
            } catch (e) {}
          }, true);
        }

        // 6) iframe 高度跟随内部真实高度
        const content = doc.querySelector(".content-scroll");
        const h = Math.max(content?.scrollHeight || 0, 100);
        if (h > 100) frame.style.height = `${h}px`;
      } catch (e) {}
    };

    let n = 0;
    const timer = window.setInterval(() => {
      n += 1;
      sync();
      if (n >= 60) window.clearInterval(timer);
    }, 400);
    sync();
    return () => window.clearInterval(timer);
  }, []);

  // 外层：接收长图消息 + 锁定背景滚动
  useEffect(() => {
    const onMsg = (ev) => {
      const d = ev.data;
      if (d && d.type === "open-long-image" && (d.src || d.srcs?.length)) {
        const frame = frameRef.current;
        const carouselIndex = Number.isInteger(d.carouselIndex) ? d.carouselIndex : 0;
        const swiper = frame?.contentWindow?.__swipers?.[carouselIndex];
        restoreRef.current = {
          carouselIndex,
          slideIndex: Number.isInteger(d.slideIndex)
            ? d.slideIndex
            : Number.isInteger(swiper?.realIndex)
              ? swiper.realIndex
              : 0,
          scrollY: window.scrollY,
        };
        setLongCloseSide(d.closeSide === "right" ? "right" : "left");
        setLongVideo(d.videoSrc || null);
        setLongImg(d.srcs?.length ? d.srcs : [d.src]);
      }
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      syncWorksTitleVisibility(frameRef.current);
    }, 120);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!longImg) return undefined;
    const body = document.body;
    const prev = body.style.overflow;
    const hadLongImageClass = body.classList.contains("long-image-open");
    body.style.overflow = "hidden";
    body.classList.add("long-image-open");
    return () => {
      body.style.overflow = prev;
      if (!hadLongImageClass) body.classList.remove("long-image-open");
    };
  }, [longImg]);

  const closeLongImage = () => {
    const saved = restoreRef.current;
    setLongImg(null);
    setLongVideo(null);
    setLongCloseSide("left");

    const restore = () => {
      const frame = frameRef.current;
      const swiper = frame?.contentWindow?.__swipers?.[saved.carouselIndex ?? 0];
      window.scrollTo({ top: saved.scrollY, left: 0, behavior: "auto" });
      if (swiper) {
        swiper.slideTo(saved.slideIndex, 0, false);
        swiper.update();
      }
    };

    window.requestAnimationFrame(() => {
      restore();
      window.requestAnimationFrame(restore);
    });
    window.setTimeout(restore, 120);
  };

  // 左右按钮只控制当前正在浏览的轮播模块
  useEffect(() => {
    const updateActiveCarousel = () => {
      const section = sectionRef.current;
      const frame = frameRef.current;
      if (!section || !frame) {
        setActiveCarousel(null);
        return;
      }

      syncWorksTitleVisibility(frame);

      const sectionRect = section.getBoundingClientRect();
      if (sectionRect.top >= window.innerHeight * 0.8 || sectionRect.bottom <= window.innerHeight * 0.2) {
        setActiveCarousel(null);
        return;
      }

      const frameRect = frame.getBoundingClientRect();
      const swipers = frame.contentWindow?.__swipers || [];
      const candidates = [0, 1, 4]
        .map((index) => {
          const swiperEl = swipers[index]?.el;
          if (!swiperEl) return null;
          const innerRect = swiperEl.getBoundingClientRect();
          const top = frameRect.top + innerRect.top;
          const bottom = top + innerRect.height;
          const visible = Math.max(0, Math.min(bottom, window.innerHeight) - Math.max(top, 0));
          return {
            index,
            visible,
            centerDistance: Math.abs(top + innerRect.height / 2 - window.innerHeight / 2),
          };
        })
        .filter(Boolean)
        .sort((a, b) => b.visible - a.visible || a.centerDistance - b.centerDistance);

      const minVisible = Math.min(160, window.innerHeight * 0.2);
      const eligible = candidates.filter((candidate) => candidate.visible >= minVisible);
      const primary = eligible[0];
      const secondary = eligible[1];
      const hasClearActiveModule =
        primary && (!secondary || primary.visible >= secondary.visible * 1.35);
      setActiveCarousel(hasClearActiveModule ? primary.index : null);
    };

    const frame = frameRef.current;
    updateActiveCarousel();
    window.addEventListener("scroll", updateActiveCarousel, { passive: true });
    window.addEventListener("resize", updateActiveCarousel);
    frame?.addEventListener("load", updateActiveCarousel);
    const timer = window.setTimeout(updateActiveCarousel, 500);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", updateActiveCarousel);
      window.removeEventListener("resize", updateActiveCarousel);
      frame?.removeEventListener("load", updateActiveCarousel);
    };
  }, []);

  const go = (carouselIndex, dir) => {
    const frame = frameRef.current;
    if (!frame || !frame.contentWindow || carouselIndex === null) return;
    const swiper = frame.contentWindow.__swipers?.[carouselIndex];
    if (!swiper) return;
    if (dir > 0) swiper.slideNext();
    else swiper.slidePrev();
  };

  const longImages = longImg ? (Array.isArray(longImg) ? longImg : [longImg]) : [];

  return (
    <section id="works" className="works-demo-page" ref={sectionRef}>
      {longImg ? (
        <div
          className="long-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLongImage();
          }}
        >
          <button className={`long-overlay__close${longCloseSide === "right" ? " long-overlay__close--right" : ""}`} onClick={closeLongImage} aria-label="关闭">
            ✕
          </button>
          {longVideo ? (
            <video
              className="long-overlay__video"
              src={longVideo}
              controls
              playsInline
              preload="metadata"
              aria-label="AIGC视频设计作品视频"
            />
          ) : null}
          {longImages.map((src, index) => (
            <img
              key={`${src}-${index}`}
              src={src}
              alt={`作品长图 ${index + 1}`}
              style={index || longVideo ? { marginTop: "24px" } : undefined}
            />
          ))}
        </div>
      ) : null}

      {activeCarousel !== null ? (
        <>
          <button className="works-nav works-nav--prev" onClick={() => go(activeCarousel, -1)} aria-label="上一页" data-controls-for={activeCarousel}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button className="works-nav works-nav--next" onClick={() => go(activeCarousel, 1)} aria-label="下一页" data-controls-for={activeCarousel}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      ) : null}

      <iframe
        ref={frameRef}
        className="works-demo-frame"
        title="Works Carousel"
        src="/works-carousel/index.html?v=works-remove-music-20261227-14"
      />
    </section>
  );
}
