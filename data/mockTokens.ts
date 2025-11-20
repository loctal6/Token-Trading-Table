// data/mockTokens.ts
export type TokenData = {
    id: string;
    name: string;
    time: string;
    mc: string;
    vol: string;
    price: string;
    green: number;
    red: number;
    image: string;
    spark: number[];
  };
  
  const NAMES = [
    "Spooderman", "MetaMask", "GigaChad", "SolanaCat", "Pepe",
    "Moonshot", "PumpLord", "OkBoomer", "AlphaWolf", "HyperX",
    "LaserBear", "CryptoBro", "Nebula", "Sundown", "PixelBoy",
    "DragonX", "ShibaClone", "ApeMax", "SpaceDog", "RustEngine",
    "TurboSol", "NekoCoin", "BlobFish", "OKX Clone", "MiniMask",
    "FrodoBag", "Froggo", "ZebraX", "NinjaCoin", "MemeLord"
  ];
  
  export function generateFakeTokens(count: number = 60): TokenData[] {
    const list: TokenData[] = [];
  
    for (let i = 0; i < count; i++) {
      const name = NAMES[Math.floor(Math.random() * NAMES.length)];
  
      list.push({
        id: "t" + i,
        name,
        time: `${Math.floor(Math.random() * 59) + 1}s`,
        mc: `$${(Math.random() * 2_000_000).toFixed(0)}`,
        vol: `$${(Math.random() * 200_000).toFixed(0)}`,
        price: (Math.random() * 1).toFixed(4),
        green: Math.floor(Math.random() * 100),
        red: Math.floor(Math.random() * 100),
        image: "/file.svg",
        spark: Array.from({ length: 20 }, () => (Math.random() * 1).toFixed(4))
          .map(Number),
      });
    }
  
    return list;
  }
  
  // default 60 tokens exported
  export const seedTokens = generateFakeTokens(60);
  