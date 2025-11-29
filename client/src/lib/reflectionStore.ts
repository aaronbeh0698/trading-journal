import { useState, useCallback } from "react";

export interface ReflectionEntry {
  id: string;
  date: string;
  content: string;
}

const initialReflections: ReflectionEntry[] = [
  {
    id: "1",
    date: "2025-11-28",
    content: "卖了大约1000u的现货，以免再继续下跌的时候，margin不够，就算没有亏 也是会爆仓的。btc横继上涨，我开着 空单，也是很折磨人。而且我这一不应该经样的，这是红单！",
  },
  {
    id: "2",
    date: "2025-11-27",
    content: "公司那边玩完了，是个好事，这是我的从新再出发。但危急睡着醒的时间不多了，如果我们是那边搞掉我自建就不能睁眼找开单，那我建对合连。",
  },
  {
    id: "3",
    date: "2025-11-26",
    content: "今天test 7 gemini的veo3，很兴奋，找了gary，读了一些东西，准上公司开会，就没什么时间听交易的东西，不过就当作放自己一天假期，明天再出发。切记 合位要大大，不要急着赚钱或亏本，你需要的是 稳定盈利！",
  },
  {
    id: "4",
    date: "2025-11-25",
    content: "公司快不行了，最近开始有压力，忙着开会，交易无法活动，当然我知道只是暂时开开始，需要再自己平衡心，每一天都是再出发，一定要趁合位合位变小，不要想着省着赚钱 或亏本，切记切记！",
  },
  {
    id: "5",
    date: "2025-11-24",
    content: "开单频率变少了，是因为忙了，是因为变政心，不知道，还没掌握到诀窍。最近忙公司的东西忙到好累",
  },
];

let globalReflections = [...initialReflections];

export function useReflections() {
  const [reflections, setReflections] = useState<ReflectionEntry[]>(globalReflections);

  const addReflection = useCallback((data: Omit<ReflectionEntry, "id">) => {
    const newEntry: ReflectionEntry = {
      ...data,
      id: Date.now().toString(),
    };
    globalReflections = [newEntry, ...globalReflections];
    setReflections([...globalReflections]);
    return newEntry;
  }, []);

  const updateReflection = useCallback((updated: ReflectionEntry) => {
    globalReflections = globalReflections.map((r) =>
      r.id === updated.id ? updated : r
    );
    setReflections([...globalReflections]);
  }, []);

  const deleteReflection = useCallback((id: string) => {
    globalReflections = globalReflections.filter((r) => r.id !== id);
    setReflections([...globalReflections]);
  }, []);

  return {
    reflections,
    addReflection,
    updateReflection,
    deleteReflection,
  };
}
