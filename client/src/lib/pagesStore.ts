import { useState, useCallback, useSyncExternalStore } from "react";

export interface ContentBlock {
  id: string;
  type: "text" | "image" | "toggle" | "table";
  content: string;
  toggleTitle?: string;
  isOpen?: boolean;
}

export interface Page {
  id: string;
  title: string;
  icon: string;
  blocks: ContentBlock[];
  createdAt: string;
}

const defaultPages: Page[] = [
  {
    id: "reflection",
    title: "交易反思",
    icon: "BookOpen",
    blocks: [
      {
        id: "1",
        type: "text",
        content: "## 交易自我思考\n\n在这里记录你的交易反思...",
      },
    ],
    createdAt: "2025-01-01",
  },
  {
    id: "strategy",
    title: "策略模型",
    icon: "Target",
    blocks: [
      {
        id: "1",
        type: "text",
        content: "## 开仓步骤：\n\n先用大周期确认阶段\n然后用小周期找精确入场点",
      },
      {
        id: "2",
        type: "text",
        content: "## 市场只有四个阶段：\n\n1. 上升趋势（顺势多）\n2. 下降趋势（顺势空）\n3. 盘整（不适合买卖，适合买底/卖顶）\n4. 反转（趋势边缘）（注意可能变盘）",
      },
    ],
    createdAt: "2025-01-01",
  },
  {
    id: "indicators",
    title: "指标用法",
    icon: "BarChart3",
    blocks: [
      {
        id: "1",
        type: "text",
        content: "## Technical Indicators Usage Guide\n\n### Moving Averages\n- EMA 21: Short-term trend direction\n- EMA 50: Medium-term support/resistance\n- SMA 200: Long-term trend identifier",
      },
      {
        id: "2",
        type: "toggle",
        content: "- Settings: 14 period\n- Overbought: Above 70\n- Oversold: Below 30\n- Look for divergences at extremes",
        toggleTitle: "RSI (Relative Strength Index)",
        isOpen: false,
      },
    ],
    createdAt: "2025-01-01",
  },
];

let pages: Page[] = [...defaultPages];
let listeners: Set<() => void> = new Set();

function emitChange() {
  listeners.forEach((listener) => listener());
}

export const pagesStore = {
  getPages: () => pages,
  
  getPage: (id: string) => pages.find((p) => p.id === id),
  
  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  
  addPage: (title: string = "Untitled") => {
    const newPage: Page = {
      id: Date.now().toString(),
      title,
      icon: "FileText",
      blocks: [{ id: "1", type: "text", content: "" }],
      createdAt: new Date().toISOString(),
    };
    pages = [...pages, newPage];
    emitChange();
    return newPage;
  },
  
  updatePage: (id: string, updates: Partial<Page>) => {
    pages = pages.map((p) => (p.id === id ? { ...p, ...updates } : p));
    emitChange();
  },
  
  updatePageTitle: (id: string, title: string) => {
    pages = pages.map((p) => (p.id === id ? { ...p, title } : p));
    emitChange();
  },
  
  updatePageBlocks: (id: string, blocks: ContentBlock[]) => {
    pages = pages.map((p) => (p.id === id ? { ...p, blocks } : p));
    emitChange();
  },
  
  deletePage: (id: string) => {
    if (["reflection", "strategy", "indicators"].includes(id)) {
      return false;
    }
    pages = pages.filter((p) => p.id !== id);
    emitChange();
    return true;
  },
};

export function usePages() {
  const pagesData = useSyncExternalStore(
    pagesStore.subscribe,
    pagesStore.getPages
  );
  
  return {
    pages: pagesData,
    addPage: pagesStore.addPage,
    updatePage: pagesStore.updatePage,
    updatePageTitle: pagesStore.updatePageTitle,
    updatePageBlocks: pagesStore.updatePageBlocks,
    deletePage: pagesStore.deletePage,
    getPage: pagesStore.getPage,
  };
}
