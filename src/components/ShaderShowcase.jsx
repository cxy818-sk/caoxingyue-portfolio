import { useRef } from "react";

const CN_INTRO =
  "具备**互联网品牌视觉**与**营销设计实践经验**，熟悉**海报、Banner、H5、新媒体**视觉等多场景设计流程。" +
  "能够结合**业务需求**完成视觉方案输出，通过信息梳理、版式优化与**视觉语言统一**提升传播效果。" +
  "熟练使用**AIGC辅助创意**探索与**设计提效**，具备优秀的**沟通协作能力**和**快速学习能力**。";

const EDU_LINES = [
  "沈阳建筑大学",
  "视觉传达设计专业",
  "班级排名前30%",
  "优秀学生二等奖学金三次",
  "优秀学生三等奖学金一次",
];

const COURSE_LINES = [
  "广告创意设计（97）",
  "视觉语意设计（95）",
  "招贴设计（91）",
  "书籍设计（90）",
  "标识与品牌形象设计（93）",
];


const CONTACT_HTML =
  '<span style="display:flex;flex-direction:column;gap:.95em;font-size:inherit;text-transform:none;align-items:flex-start">' +
  '<span style="display:flex;align-items:center;gap:.45em;white-space:nowrap;font-weight:600;line-height:1.45">' +
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l1.5 4.5-2.2 1.6a12 12 0 0 0 5.6 5.6l1.6-2.2L20 15v4a1.5 1.5 0 0 1-1.7 1.5C10.6 19.7 4.3 13.4 3.5 5.7A1.5 1.5 0 0 1 5 4Z"/></svg>' +
  "<span>电话：15040005129</span></span>" +
  '<span style="display:flex;align-items:center;gap:.45em;white-space:nowrap;font-weight:600;line-height:1.45">' +
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3.5 7 7.2 5.4a2 2 0 0 0 2.6 0L20.5 7"/></svg>' +
  "<span>邮箱：3362675311@qq.com</span></span>" +
  '<span style="display:flex;align-items:center;gap:.45em;white-space:nowrap;font-weight:600;line-height:1.45">' +
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-8 8H4l2-3.2A8 8 0 1 1 21 12Z"/></svg>' +
  "<span>微信：cxyluck0818felix</span></span>" +
  "</span>";

const cnHtml = CN_INTRO.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
const linesHtml = (arr) =>
  arr
    .map(
      (line) =>
        '<span class="oh" style="display:block;white-space:nowrap;margin-bottom:0.85em">' +
        '<span class="oh__inner" style="display:block;white-space:nowrap">' +
        line +
        "</span></span>"
    )
    .join("");

function applyTweaks(doc) {
  if (!doc) return;
  const hasStyle = !!doc.getElementById("page2-tweaks");
  try {
    if (!hasStyle) {
    const style = doc.createElement("style");
    style.id = "page2-tweaks";
    style.textContent = `
      :root { --color-bg: #ffffff !important; }
      html, body { background: #ffffff !important; }
      .frame { display: none !important; }
      .item__link { transform: translateY(-14px); }
      .item__desc { text-align: justify; text-justify: inter-ideograph; }
      .item__desc strong { font-weight: 700; }
      .item__desc { text-transform: none !important; }
    `;
    doc.head.appendChild(style);
    }

    // 第 2 张：年份 / 标题 / “4 段互联网及科技大厂实习经验”
    const items = doc.querySelectorAll(".item");
    const item2 = items[1];
    if (item2) {
      const t2 = item2.querySelector(".item__title");
      if (t2) t2.textContent = "Internship Experience";
      const d2 = item2.querySelector(".item__desc");
      if (d2) {
        d2.innerHTML =
          '<span style="display:flex;align-items:flex-end;justify-content:flex-start;gap:.6em;width:100%">' +
          '<span style="font-size:7em;font-weight:700;line-height:.8;letter-spacing:-.04em;color:#3a3a3a">4</span>' +
          '<span style="display:flex;flex-direction:column;align-items:flex-start;line-height:1.15;padding-bottom:0;margin-bottom:-0.35em">' +
          '<span style="font-weight:600">段互联网及科技大厂</span>' +
          '<span style="color:#6b6b6b">实习经验</span>' +
          "</span></span>";
      }
    }

// 第 1 / 3 张：标题 ABOUT ME、描述用中文介绍（与之前一致）；第 1 张年份 2023-2027
    const items2 = doc.querySelectorAll(".item");
    [items2[0], items2[2]].forEach((it, idx) => {
      if (!it) return;
      const t = it.querySelector(".item__title");
      if (t) {
        t.textContent = idx === 0 ? "ABOUT ME" : "Contact Details";
        t.style.whiteSpace = "nowrap";
      }
      const d = it.querySelector(".item__desc");
      if (d) d.innerHTML = cnHtml;
    });
// 第 3 张：下方文字改成联系方式（带小图标）
    const item3 = items2[2];
    if (item3) {
      const d3 = item3.querySelector(".item__desc");
      if (d3) {
        const ic = (path) =>
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
          'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + path + "</svg>";
        const row = (icon, text) =>
          '<span style="display:flex;align-items:center;gap:.45em;white-space:nowrap;font-size:inherit;font-weight:600;line-height:1.45;text-transform:none">' +
          icon +
          "<span>" +
          text +
          "</span></span>";
        d3.innerHTML =
          '<span style="display:flex;flex-direction:column;gap:.95em;font-size:inherit;text-transform:none;align-items:flex-start">' +
          row(ic('<path d="M5 4h4l1.5 4.5-2.2 1.6a12 12 0 0 0 5.6 5.6l1.6-2.2L20 15v4a1.5 1.5 0 0 1-1.7 1.5C10.6 19.7 4.3 13.4 3.5 5.7A1.5 1.5 0 0 1 5 4Z"/>'), "电话：15040005129") +
          row(ic('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3.5 7 7.2 5.4a2 2 0 0 0 2.6 0L20.5 7"/>'), "邮箱：3362675311@qq.com") +
          row(ic('<path d="M21 12a8 8 0 0 1-8 8H4l2-3.2A8 8 0 1 1 21 12Z"/>'), "微信：cxyluck0818felix") +
          "</span>";
      }
    }

    if (items2[0]) {
      const w1 = doc.createTreeWalker(items2[0], NodeFilter.SHOW_TEXT);
      const n1 = [];
      while (w1.nextNode()) n1.push(w1.currentNode);
      n1.forEach((n) => {
        if (n.nodeValue && /^\s*20\d\d\s*$/.test(n.nodeValue)) n.nodeValue = "2023-2027";
      });
    }

    if (items2[2]) {
      const w3 = doc.createTreeWalker(items2[2], NodeFilter.SHOW_TEXT);
      const n3 = [];
      while (w3.nextNode()) n3.push(w3.currentNode);
      n3.forEach((n) => {
        if (n.nodeValue && /^\s*2022\s*$/.test(n.nodeValue)) n.nodeValue = "至今";
      });
    }

    // 详情页（只改第一个 preview）：去掉照片上大字 / about me / 教育背景 / 主修课程
    const prev = doc.querySelector(".previews .preview");
    if (prev) {
      const big = prev.querySelector(".preview__title");
      if (big) big.textContent = "";
      const start = prev.querySelector(".preview__column--start");
      if (start) {
        const name = start.querySelector(".preview__column-title--main");
        if (name) name.textContent = "about me";
        const spans = start.querySelectorAll("span.oh");
        if (spans.length) spans[spans.length - 1].textContent = "2023~2027";
      }
      const cols = prev.querySelectorAll(".preview__column");
      if (cols[1]) {
        const h = cols[1].querySelector(".preview__column-title");
        if (h) h.textContent = "教育背景";
        cols[1].style.transform = "translateX(-3vw)";
        const pEl = cols[1].querySelector("p");
        if (pEl) pEl.innerHTML = linesHtml(EDU_LINES);
      }
      if (cols[2]) {
        const h = cols[2].querySelector(".preview__column-title");
        if (h) h.textContent = "主修课程";
        const pEl = cols[2].querySelector("p");
        if (pEl) pEl.innerHTML = linesHtml(COURSE_LINES);
      }
    }

    // 第 2 张的详情页：左列 / 实习经历 / 掌握技能
    const previews = doc.querySelectorAll(".previews .preview");
    const p2 = previews[1];
    if (p2) {
      const big2 = p2.querySelector(".preview__title");
      if (big2) big2.textContent = "";

      // 左列：姓名 → 丰富的实习经历；年份 → 2025~2026
      const start2 = p2.querySelector(".preview__column--start");
      if (start2) {
        const name2 = start2.querySelector(".preview__column-title--main");
        if (name2) name2.textContent = "丰富的实习经历";
        const spans2 = start2.querySelectorAll("span.oh");
        if (spans2.length) spans2[spans2.length - 1].textContent = "2025~2026";
      }

      const cols2 = p2.querySelectorAll(".preview__column");
      // 中列：实习经历（职位 + 时间）
      if (cols2[1]) {
        const h = cols2[1].querySelector(".preview__column-title");
        if (h) h.textContent = "实习经历";
        const pEl = cols2[1].querySelector("p");
        if (pEl) {
          pEl.innerHTML = linesHtml([
            "联想集团 - 视觉运营设计实习生 - 2026年11月至今",
            "快手 - 设计实习生 - 2026年9月至2026年11月",
            "360集团 - 视觉设计实习生 - 2026年5月至2026年8月",
            "滴滴出行 - 品牌营销设计实习生 - 2026年1月至2026年5月",
          ]);
        }
      }
      // 右列：掌握技能 + 六行技能
      if (cols2[2]) {
        const h2 = cols2[2].querySelector(".preview__column-title");
        if (h2) h2.textContent = "掌握技能";
        const pEl2 = cols2[2].querySelector("p");
        if (pEl2) {
          pEl2.innerHTML = linesHtml([
            "AIGC设计",
            "运营设计",
            "视觉设计",
            "平面设计",
            "品牌营销设计",
            "商业设计思维能力",
          ]);
        }
      }
    }

// 第 3 张的详情页（二维码那张）：去照片大字 / 左列请联系我+至亲 / 中列联系方式 / 右列欢迎联系我
    const p3 = previews[2];
    if (p3) {
      const big3 = p3.querySelector(".preview__title");
      if (big3) big3.textContent = "";

      const start3 = p3.querySelector(".preview__column--start");
      if (start3) {
        const name3 = start3.querySelector(".preview__column-title--main");
        if (name3) name3.textContent = "请联系我";
        const spans3 = start3.querySelectorAll("span.oh");
        if (spans3.length) spans3[spans3.length - 1].textContent = "至今";
      }

      const cols3 = p3.querySelectorAll(".preview__column");
      if (cols3[1]) {
        const h = cols3[1].querySelector(".preview__column-title");
        if (h) h.textContent = "联系方式";
        const pEl = cols3[1].querySelector("p");
        if (pEl) pEl.innerHTML = CONTACT_HTML;
      }
      if (cols3[2]) {
        const h2 = cols3[2].querySelector(".preview__column-title");
        if (h2) h2.textContent = "欢迎联系我";
        const pEl2 = cols3[2].querySelector("p");
        if (pEl2) pEl2.innerHTML = "";
      }
    }

    // 列表里的年份统一改成 2025-至今（第 2 张）
    if (item2) {
      const walker = doc.createTreeWalker(item2, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach((n) => {
        if (n.nodeValue && /^\s*20\d\d\s*$/.test(n.nodeValue)) n.nodeValue = "2025-至今";
      });
    }
  } catch (err) {
    console.warn("[page2-tweaks]", err);
  }
}

/* 第二页：Cover Page Transition（你给的源文件构建产物，原样加载）
   仅在上层做文字/颜色微调，图片与动效保持原版 */
export default function ShaderShowcase() {
  const frameRef = useRef(null);

  const onLoad = () => {
    const frame = frameRef.current;
    if (!frame) return;
    const doc = frame.contentDocument;
    const win = frame.contentWindow;
    if (!doc || !win) return;

    // iframe 内部的滚轮交给整页使用，避免在自我介绍页卡住、无法滑到作品展示
    if (!win.__outerWheelForwarded) {
      win.__outerWheelForwarded = true;
      let frameRequest = 0;
      let pendingDelta = 0;
      const flushWheel = () => {
        frameRequest = 0;
        if (!pendingDelta) return;
        window.scrollBy({ top: pendingDelta, left: 0, behavior: "auto" });
        pendingDelta = 0;
      };
      win.addEventListener(
        "wheel",
        (ev) => {
          ev.preventDefault();
          ev.stopImmediatePropagation();
          const unit = ev.deltaMode === 1 ? 16 : ev.deltaMode === 2 ? win.innerHeight : 1;
          pendingDelta += ev.deltaY * unit;
          if (!frameRequest) frameRequest = window.requestAnimationFrame(flushWheel);
        },
        { capture: true, passive: false }
      );
    }

    applyTweaks(doc);
    // 原版页面的 JS 会在初始化/动画时把文字写回原文，
    // 这里在短时间内重复补写，保证最终显示的就是我们的内容
    let n = 0;
    const timer = window.setInterval(() => {
      n += 1;
      applyTweaks(doc);
      if (n >= 24) window.clearInterval(timer);
    }, 500);
    doc.addEventListener("click", () => {
      applyTweaks(doc);
      window.setTimeout(() => applyTweaks(doc), 300);
      window.setTimeout(() => applyTweaks(doc), 900);
    });

    const sync = () => {
      try {
        const h = Math.max(
          doc.documentElement.scrollHeight,
          doc.body ? doc.body.scrollHeight : 0
        );
        if (h > 100) frame.style.height = `${h}px`;
      } catch (err) {
        /* 忽略 */
      }
    };
    sync();
    window.setTimeout(sync, 400);
    window.setTimeout(sync, 1200);
  };

  return (
    <section className="cover-demo-page" id="cover-demo">
      <iframe
        ref={frameRef}
        className="cover-demo-frame"
        title="Cover Page Transition"
        src="/cover-demo/index.html"
        onLoad={onLoad}
      />
    </section>
  );
}
