import type { TokenData } from "@/data/mockTokens";

export const seedTokens: TokenData[] = [
  {
    id: "t1",
    name: "Matthew",
    time: "2s",
    mc: "$4.73K",
    vol: "$1K",
    price: "0.033",
    green: 9,
    red: 7,
    image: "/file.svg",
    spark: [0.028, 0.029, 0.030, 0.031, 0.032, 0.034],
  },
  {
    id: "t2",
    name: "Spooderman",
    time: "29s",
    mc: "$1.24M",
    vol: "$27K",
    price: "0.12",
    green: 20,
    red: 20,
    image: "/globe.svg",
    spark: [0.08, 0.09, 0.095, 0.1, 0.11],
  },
  {
    id: "t3",
    name: "OKX",
    time: "2m",
    mc: "$115K",
    vol: "$4K",
    price: "1.2000",
    green: 44,
    red: 96,
    image: "/window.svg",
    spark: [1.1, 1.15, 1.16, 1.18, 1.2],
  },
  {
    id: "t4",
    name: "MetaMask",
    time: "3m",
    mc: "$115K",
    vol: "$4K",
    price: "0.0150",
    green: 95,
    red: 8,
    image: "/file.svg",
    spark: [0.012, 0.013, 0.014, 0.015],
  },
  {
    id: "t5",
    name: "Orlando",
    time: "7s",
    mc: "$48K",
    vol: "$12K",
    price: "0.0400",
    green: 75,
    red: 75,
    image: "/next.svg",
    spark: [0.03, 0.035, 0.038, 0.04],
  }
];

export function partitionTokens(tokens: TokenData[]) {
  const a: TokenData[] = [];
  const b: TokenData[] = [];
  const c: TokenData[] = [];

  tokens.forEach((token, index) => {
    if (index % 3 === 0) a.push(token);
    else if (index % 3 === 1) b.push(token);
    else c.push(token);
  });

  return { newPairs: a, finalStretch: b, migrated: c };
}
