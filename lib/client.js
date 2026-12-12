/**
 * dsh-anthropic-fonts — 把 claude.ai 的排版策略搬进 DSH Web。
 *
 * 数据来源：claude.ai 运行中的页面（2026-12 实测：document.fonts / 计算样式 / @font-face）。
 * 实测结论：
 *   · anthropic-sans / anthropic-serif / anthropic-mono 是可变字体，wght 300–800，另带 opsz；
 *     三者都**不含任何 CJK 字形**，所以 claude.ai 的中文一定落到本地回退字体上。
 *   · 字重刻度：正文 400、控制件 435、表头·标题 520、semibold 580、bold 600；
 *     正文 15px/24px、UI 14px/20px、letter-spacing 全部 normal。
 *   · 族顺序：拉丁 Anthropic → system-ui / Segoe UI → PingFang·Hiragino → 中文 → 泛型。
 *
 * 本机字体面（安装后由插件按名字引用，仓库不含字体文件）：
 *   Anthropic Interface Beta 26-303     UI 无衬线（wght 300–700，GRAD 0–200，opsz 12–16）
 *   Anthropic Sans Variable Text        无衬线备用（含真斜体）
 *   Anthropic Serif Variable Text       对话衬线（wght 300–700，opsz 16–48，含真斜体）
 *   Anthropic Mono Web                  代码（wght 300–800，含真斜体）
 *   中文：Noto Sans SC / Noto Serif SC（均为可变字体，能落在 520/580 上）
 *   刻意**不**引用 Source Han Serif SC：它是静态分档字体，而且在不少机器上该家族只有 Heavy
 *   一面，会把中文正文顶成粗宋；Noto Serif SC 与它同源，且带真实字重轴。
 */

window.__ModuleLoader__.load({
  id: "dsh-anthropic-fonts",
  factory: function (require) {
    var module = { exports: {} };
    var exports = module.exports;

    // 与 claude.ai 的族顺序一致：拉丁 Anthropic 可变字体 → 旧静态 Anthropic → 系统 UI → 中文。
    var SANS = [
      "'Anthropic Interface Beta 26-303'",
      "'Anthropic Sans Variable Text'",
      "'Anthropic Sans Web Text'",
      "system-ui",
      "'Segoe UI'",
      "Roboto",
      "Helvetica",
      "Arial",
      "'Noto Sans SC'",
      "'PingFang SC'",
      "'Hiragino Sans GB'",
      "'Microsoft YaHei'",
      "sans-serif"
    ].join(", ");

    // 衬线栈照抄 claude.ai：Anthropic Serif → 衬线回退 → 中文衬线（宋体系，必须有 Regular 面）。
    var SERIF = [
      "'Anthropic Serif Variable Text'",
      "'Anthropic Serif Web Text'",
      "Georgia",
      "'Times New Roman'",
      "'Noto Serif SC'",
      "'Songti SC'",
      "'SimSun'",
      "serif"
    ].join(", ");

    // mono：claude.ai 的顺序是 anthropic-mono → ui-monospace → monospace → SF Mono / Menlo / Consolas。
    var MONO = [
      "'Anthropic Mono Web'",
      "'Anthropic Mono Variable'",
      "ui-monospace",
      "monospace",
      "'SF Mono'",
      "Menlo",
      "Consolas",
      "'Noto Sans SC'",
      "'Source Han Sans SC'"
    ].join(", ");

    // DSH >= 0.2 的排版分两层：--dsh-font-family-{text,code} 是唯一事实来源（设置里的
    // 「正文字体 / 代码字体」写的就是它们），theme 再在 body 上把它们拼进 --dsw-font-family /
    // --ds-font-family-code。所以必须覆盖 --dsh-* 这一层：只写 --dsw-font-family 会被 body 上那条
    // 派生声明盖掉（0.1.x 没有 --dsh-* 层，故两套都写，两条曲线同时可用）。
    var ROOT =
      "html:root{" +
      "--dsh-font-family-text:" + SANS + ";" +
      "--dsh-font-family-code:" + MONO + ";" +
      "--dsw-font-family:" + SANS + ";" +
      "--ds-font-family-code:" + MONO + ";" +
      "--dsw-font-serif:" + SERIF +
      "}";

    // 0.2.x 起 Markdown 正文与标题都走 font 简写 token（font:var(--dsw-font-markdown-h1)），
    // 字体族已经烧进简写里。这里用宿主自己的 style / weight / size / line-height 分量重建简写：
    // 字号行高继续跟随 DSH（含设置里的字号调整），只换字体族与字重刻度。
    var DELTA = "var(--dsh-content-font-delta)";
    var DELTA_2 = "var(--dsh-content-font-delta-secondary,0px)";
    var SIZE = "var(--dsh-content-font-size,14px)";
    var SIZE_2 = "var(--dsh-content-font-size-secondary,13px)";
    // [variant, font-style, font-weight, font-size, line-height]
    // 字重取 claude.ai 的实测刻度：标题 520（--cds-prose-weight-heading-serif）、
    // bold 600（--cds-font-weight-bold）、semibold 580（--cds-font-weight-semibold）。
    // 520 在可变字体上是真实的中间字重，不再是浏览器的伪粗体。
    var VARIANTS = [
      ["h1", "normal", "520", "calc(21px + " + DELTA + ")", "calc(30px + " + DELTA + ")"],
      ["h2", "normal", "520", "calc(19px + " + DELTA + ")", "calc(28px + " + DELTA + ")"],
      ["h3", "normal", "520", "calc(18px + " + DELTA + ")", "calc(26px + " + DELTA + ")"],
      ["h4", "normal", "520", SIZE, "calc(24px + " + DELTA + ")"],
      ["base", "normal", "400", SIZE, "calc(24px + " + DELTA + ")"],
      ["base-strong", "normal", "600", SIZE, "calc(24px + " + DELTA + ")"],
      ["base-italic", "italic", "400", SIZE, "calc(24px + " + DELTA + ")"],
      ["base-strong-italic", "italic", "600", SIZE, "calc(24px + " + DELTA + ")"],
      ["table", "normal", "400", SIZE_2, "calc(22px + " + DELTA_2 + ")"],
      ["table-head", "normal", "520", SIZE_2, "calc(22px + " + DELTA_2 + ")"],
      ["small", "normal", "400", "12px", "20px"],
      ["small-strong", "normal", "580", "12px", "20px"],
      ["small-italic", "italic", "400", "12px", "20px"],
      ["small-strong-italic", "italic", "580", "12px", "20px"]
    ];

    function part(variant, field, fallback) {
      return "var(--dsw-font-markdown-" + variant + "-" + field + "," + fallback + ")";
    }

    function markdownTokens() {
      var decls = [];
      for (var i = 0; i < VARIANTS.length; i++) {
        var variant = VARIANTS[i][0];
        // 0.1.x 的选择器读的是这个族 token；0.2.x 已没有选择器读它，保留不影响新版本。
        decls.push("--dsw-font-markdown-" + variant + "-font-family:var(--dsw-font-serif)");
        decls.push(
          "--dsw-font-markdown-" + variant + ":" +
            part(variant, "font-style", VARIANTS[i][1]) + " " +
            part(variant, "font-weight", VARIANTS[i][2]) + " " +
            part(variant, "font-size", VARIANTS[i][3]) + "/" +
            part(variant, "line-height", VARIANTS[i][4]) + " " +
            "var(--dsw-font-serif)"
        );
      }
      // Anthropic 的可变字体带 opsz 轴（Interface 12–16，Serif 16–48）；静态字面上是 no-op。
      return "html body{" + decls.join(";") + ";font-optical-sizing:auto}";
    }

    var css = ROOT + markdownTokens();

    function apply(ctx) {
      if (typeof document === "undefined") return;
      var tagId = "dsh-anthropic-fonts/fonts.css";
      if (document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") !== null) return;
      var tag = document.createElement("style");
      tag.dataset.plugin = "dsh-anthropic-fonts";
      tag.dataset.pluginCss = tagId;
      tag.textContent = css;
      document.head.appendChild(tag);
      ctx.effect(function () {
        return function () { tag.remove(); };
      });
    }

    exports.apply = apply;
    exports.inject = [];
    return module.exports;
  }
});
