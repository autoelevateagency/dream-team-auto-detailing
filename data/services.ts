export type ServiceSlot = "s1" | "s2" | "s3" | "s4" | "s5" | "s6";

export type ServiceMeta = {
  slot: ServiceSlot;
  dictionaryIndex: number;
};

export const SERVICE_LAYOUT: ServiceMeta[] = [
  { slot: "s1", dictionaryIndex: 0 },
  { slot: "s2", dictionaryIndex: 1 },
  { slot: "s3", dictionaryIndex: 2 },
  { slot: "s4", dictionaryIndex: 3 },
  { slot: "s5", dictionaryIndex: 4 },
  { slot: "s6", dictionaryIndex: 5 },
];
