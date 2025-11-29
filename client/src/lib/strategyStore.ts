import { useState, useCallback } from "react";

export interface StrategySetup {
  id: string;
  title: string;
  tags: string[];
  explanation: string;
  rules: string[];
  imageUrl: string;
  sampleModelUrl: string;
}

const initialSetups: StrategySetup[] = [
  {
    id: "1",
    title: "Setup 1: AMD",
    tags: ["Liquidity", "SMC"],
    explanation: "Explanation: The price forms a range and during its formation the institutional players create liquidity on both sides, creating doubts to the retailer as to where the next price move will go.\n\nThe key to this setup is to wait for the price to leave the range, creating a false breakout and then return to the range with good momentum, indicating that it was not a breakout but a liquidity sweep.",
    rules: [
      "Range formation (accumulation)",
      "Finding point of interest to which the price can go before an expansion (manipulation).",
      "Find point of interest that the price will go to afterwards (expansion).",
    ],
    imageUrl: "",
    sampleModelUrl: "",
  },
  {
    id: "2",
    title: "Setup 2: FVG",
    tags: ["FVG", "Imbalance"],
    explanation: "Fair Value Gap (FVG) is an imbalance in the market structure where price moves rapidly, leaving a gap between candles. These gaps often act as magnets for price to return to.",
    rules: [
      "Identify a 3-candle pattern where middle candle body doesn't overlap with wicks of surrounding candles",
      "Wait for price to return to the FVG zone",
      "Enter when price shows rejection from the FVG",
    ],
    imageUrl: "",
    sampleModelUrl: "",
  },
  {
    id: "3",
    title: "Setup 3: BoS Entry",
    tags: ["Structure", "BOS"],
    explanation: "Break of Structure (BoS) entry focuses on entering after a confirmed change in market structure. This provides high probability entries in the direction of the new trend.",
    rules: [
      "Wait for clear break of previous swing high/low",
      "Identify order block or FVG formed before the break",
      "Enter on pullback to the identified zone",
    ],
    imageUrl: "",
    sampleModelUrl: "",
  },
];

let globalSetups = [...initialSetups];

export function useStrategySetups() {
  const [setups, setSetups] = useState<StrategySetup[]>(globalSetups);

  const addSetup = useCallback((data: Omit<StrategySetup, "id">) => {
    const newSetup: StrategySetup = {
      ...data,
      id: Date.now().toString(),
    };
    globalSetups = [...globalSetups, newSetup];
    setSetups([...globalSetups]);
    return newSetup;
  }, []);

  const updateSetup = useCallback((updated: StrategySetup) => {
    globalSetups = globalSetups.map((s) =>
      s.id === updated.id ? updated : s
    );
    setSetups([...globalSetups]);
  }, []);

  const deleteSetup = useCallback((id: string) => {
    globalSetups = globalSetups.filter((s) => s.id !== id);
    setSetups([...globalSetups]);
  }, []);

  return {
    setups,
    addSetup,
    updateSetup,
    deleteSetup,
  };
}
