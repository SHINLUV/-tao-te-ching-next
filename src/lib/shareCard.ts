/**
 * 分享卡片生成器 — Canvas渲染，零外部依赖
 * 生成精美水墨风卡片PNG，用于社交分享
 */

const CARD_WIDTH = 1080;
const CARD_HEIGHT = 1350;

export interface ShareCardData {
  type: "oracle" | "fortune" | "daily";
  chineseText: string;
  englishText?: string;
  chapterNumber?: number;
  chapterTitle?: string;
  interpretation?: string;
  advice?: string;
  fortuneLevel?: string;
}

/**
 * 绘制水墨纹理背景
 */
function drawInkBackground(ctx: CanvasRenderingContext2D) {
  // 底色
  ctx.fillStyle = "#0a0a0a";
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);

  // 水墨晕染层
  const layers = [
    { x: 0.3, y: 0.2, r: 600, color: "rgba(20,25,30,0.6)" },
    { x: 0.7, y: 0.8, r: 500, color: "rgba(15,22,18,0.5)" },
    { x: 0.5, y: 0.5, r: 800, color: "rgba(122,154,138,0.02)" },
    { x: 0.2, y: 0.6, r: 400, color: "rgba(196,212,200,0.02)" },
    { x: 0.8, y: 0.3, r: 350, color: "rgba(10,15,20,0.4)" },
  ];

  layers.forEach(({ x, y, r, color }) => {
    const gradient = ctx.createRadialGradient(
      x * CARD_WIDTH,
      y * CARD_HEIGHT,
      0,
      x * CARD_WIDTH,
      y * CARD_HEIGHT,
      r
    );
    gradient.addColorStop(0, color);
    gradient.addColorStop(0.5, color.replace("0.", "0.0"));
    gradient.addColorStop(1, "transparent");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);
  });

  // 墨点肌理
  for (let i = 0; i < 80; i++) {
    const x = Math.random() * CARD_WIDTH;
    const y = Math.random() * CARD_HEIGHT;
    const r = Math.random() * 3 + 1;
    const alpha = Math.random() * 0.08 + 0.01;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(196,212,200,${alpha})`;
    ctx.fill();
  }

  // 金色粒子点缀
  for (let i = 0; i < 15; i++) {
    const x = Math.random() * CARD_WIDTH;
    const y = Math.random() * CARD_HEIGHT;
    const r = Math.random() * 1.5 + 0.5;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(201,169,110,${Math.random() * 0.3 + 0.1})`;
    ctx.fill();
  }
}

/**
 * 绘制文字（支持竖排和横排）
 */
function drawText(
  ctx: CanvasRenderingContext2D,
  text: string,
  options: {
    x: number;
    y: number;
    fontSize: number;
    color: string;
    fontFamily?: string;
    textAlign?: CanvasTextAlign;
    maxWidth?: number;
  }
) {
  const {
    x,
    y,
    fontSize,
    color,
    fontFamily = "'Noto Serif SC', serif",
    textAlign = "center",
    maxWidth,
  } = options;

  ctx.font = `${fontSize}px ${fontFamily}`;
  ctx.fillStyle = color;
  ctx.textAlign = textAlign;
  ctx.textBaseline = "top";

  if (maxWidth) {
    // 简单换行
    const lines: string[] = [];
    let currentLine = "";
    for (const char of text) {
      const testLine = currentLine + char;
      if (ctx.measureText(testLine).width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = char;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) lines.push(currentLine);

    const lineHeight = fontSize * 1.6;
    lines.forEach((line, i) => {
      ctx.fillText(line, x, y + i * lineHeight);
    });
  } else {
    ctx.fillText(text, x, y);
  }
}

/**
 * 生成分享卡片并触发下载
 */
export async function generateShareCard(
  data: ShareCardData
): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = CARD_WIDTH;
  canvas.height = CARD_HEIGHT;
  const ctx = canvas.getContext("2d")!;

  // 1. 水墨背景
  drawInkBackground(ctx);

  // 2. 顶部装饰线
  ctx.strokeStyle = "rgba(201,169,110,0.2)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(CARD_WIDTH * 0.2, 100);
  ctx.lineTo(CARD_WIDTH * 0.8, 100);
  ctx.stroke();

  // 顶部小点
  ctx.beginPath();
  ctx.arc(CARD_WIDTH / 2, 100, 3, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(201,169,110,0.4)";
  ctx.fill();

  // 3. 太极小印
  const taijiY = 170;
  ctx.beginPath();
  ctx.arc(CARD_WIDTH / 2, taijiY, 30, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(122,154,138,0.3)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // 太极曲线
  ctx.beginPath();
  ctx.arc(CARD_WIDTH / 2, taijiY, 15, Math.PI / 2, (Math.PI * 3) / 2);
  ctx.strokeStyle = "rgba(122,154,138,0.3)";
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(CARD_WIDTH / 2, taijiY, 15, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();

  // 太极两点
  ctx.beginPath();
  ctx.arc(CARD_WIDTH / 2, taijiY - 7.5, 3, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(196,212,200,0.5)";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(CARD_WIDTH / 2, taijiY + 7.5, 3, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(0,0,0,0.5)";
  ctx.fill();

  // 4. 主文字 - 中文竖排大字
  const mainTextY = 280;
  const chineseChars = data.chineseText.replace(/\s/g, "").split("");

  // 计算竖排布局
  const charsPerLine = 6;
  const lineHeight = 58;
  const colWidth = 80;
  const totalCols = Math.ceil(chineseChars.length / charsPerLine);

  const startX = CARD_WIDTH / 2 - ((totalCols - 1) * colWidth) / 2;

  for (let col = 0; col < totalCols; col++) {
    for (let row = 0; row < charsPerLine; row++) {
      const idx = col * charsPerLine + row;
      if (idx >= chineseChars.length) break;

      ctx.font = `42px "Ma Shan Zheng", serif`;
      ctx.fillStyle = "#c9a96e";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(
        chineseChars[idx],
        startX + col * colWidth,
        mainTextY + row * lineHeight
      );
    }
  }

  // 5. 分隔线
  const dividerY = mainTextY + charsPerLine * lineHeight + 60;
  ctx.strokeStyle = "rgba(201,169,110,0.2)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(CARD_WIDTH * 0.3, dividerY);
  ctx.lineTo(CARD_WIDTH * 0.7, dividerY);
  ctx.stroke();

  // 中间菱形
  ctx.save();
  ctx.translate(CARD_WIDTH / 2, dividerY);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = "rgba(201,169,110,0.2)";
  ctx.fillRect(-3, -3, 6, 6);
  ctx.restore();

  // 6. 英文翻译（如果有）
  if (data.englishText) {
    drawText(ctx, data.englishText, {
      x: CARD_WIDTH / 2,
      y: dividerY + 40,
      fontSize: 18,
      color: "rgba(196,212,200,0.5)",
      fontFamily: "'Noto Serif SC', serif",
      maxWidth: CARD_WIDTH * 0.6,
    });
  }

  // 7. 章节信息
  if (data.chapterNumber) {
    const chapterY = data.englishText ? dividerY + 120 : dividerY + 50;
    drawText(
      ctx,
      `— 第${data.chapterNumber}章${
        data.chapterTitle ? " · " + data.chapterTitle : ""
      } —`,
      {
        x: CARD_WIDTH / 2,
        y: chapterY,
        fontSize: 22,
        color: "rgba(122,154,138,0.6)",
        fontFamily: "'Ma Shan Zheng', serif",
      }
    );
  }

  // 8. 签级（灵签模式）
  if (data.fortuneLevel) {
    const levelColors: Record<string, string> = {
      上上: "#c9a96e",
      上: "#7a9a8a",
      中: "#a8c8b8",
      下: "#c4d4c8",
    };
    drawText(ctx, data.fortuneLevel, {
      x: CARD_WIDTH / 2,
      y: dividerY + 100,
      fontSize: 48,
      color: levelColors[data.fortuneLevel] || "#7a9a8a",
      fontFamily: "'Ma Shan Zheng', serif",
    });
  }

  // 9. 底部信息
  const bottomY = CARD_HEIGHT - 200;

  // 底部装饰线
  ctx.strokeStyle = "rgba(201,169,110,0.2)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(CARD_WIDTH * 0.2, bottomY);
  ctx.lineTo(CARD_WIDTH * 0.8, bottomY);
  ctx.stroke();

  drawText(ctx, "道德经 · 玄之又玄", {
    x: CARD_WIDTH / 2,
    y: bottomY + 30,
    fontSize: 28,
    color: "rgba(196,212,200,0.7)",
    fontFamily: "'Ma Shan Zheng', serif",
  });

  drawText(ctx, "Tao Te Ching · The Mystery of Mysteries", {
    x: CARD_WIDTH / 2,
    y: bottomY + 70,
    fontSize: 14,
    color: "rgba(122,154,138,0.4)",
  });

  // 二维码占位
  const qrY = bottomY + 110;
  ctx.fillStyle = "rgba(255,255,255,0.03)";
  ctx.fillRect(CARD_WIDTH / 2 - 30, qrY, 60, 60);
  ctx.strokeStyle = "rgba(122,154,138,0.15)";
  ctx.lineWidth = 1;
  ctx.strokeRect(CARD_WIDTH / 2 - 30, qrY, 60, 60);
  drawText(ctx, "扫码体验", {
    x: CARD_WIDTH / 2,
    y: qrY + 70,
    fontSize: 11,
    color: "rgba(122,154,138,0.3)",
  });

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      resolve(blob!);
    }, "image/png");
  });
}

/**
 * 触发下载
 */
export function downloadCard(blob: Blob, filename = "tao-te-ching-share.png") {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
