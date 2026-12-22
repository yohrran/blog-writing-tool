type TripItem = {
  id: string;
  day: 1 | 2;
  slot: string; // "점심", "저녁" 같은 시간대
  planned: string | null;
  actual: string | null;
  plannedCost: number | null;
  actualCost: number | null;
  note?: string;
};

export const gangneung: TripItem[] = [
  {
    id: "snack",
    day: 1,
    slot: "아침 간식",
    planned: "한정선",
    actual: "한정선 (서울역 구매, KTX에서)",
    plannedCost: null,
    actualCost: 6000,
    note: "선아는 또 먹고 싶어 했고, 나는 별로라 안 된다고 했다",
  },
  {
    id: "lunch1",
    day: 1,
    slot: "점심",
    planned: "엄지네포장마차",
    actual: "정화식당 갈치조림",
    plannedCost: null,
    actualCost: 28000,
    note: "공동 1위",
  },
  {
    id: "cafe",
    day: 1,
    slot: "오후",
    planned: "중앙시장·월화거리",
    actual: "카페 시로울 + 길감자",
    plannedCost: null,
    actualCost: 17400,
    note: "길감자는 두 입까지만 진짜 맛있었다",
  },
  {
    id: "dinner1",
    day: 1,
    slot: "저녁",
    planned: "동화가든",
    actual: "동화가든 짬뽕순두부",
    plannedCost: null,
    actualCost: 30000,
  },
  {
    id: "night1",
    day: 1,
    slot: "야식",
    planned: "서울양계 포장",
    actual: "서울양계 닭강정 + 편의점",
    plannedCost: null,
    actualCost: 25000,
    note: "공동 1위",
  },
  {
    id: "lunch2",
    day: 2,
    slot: "점심",
    planned: "옹심이집",
    actual: "고씨네 동해막국수",
    plannedCost: null,
    actualCost: 36100,
  },
  {
    id: "takeout2",
    day: 2,
    slot: "포장",
    planned: null,
    actual: "서울양계 닭강정 (또)",
    plannedCost: null,
    actualCost: 28500,
    note: "계획에 없던 재구매",
  },
];

export const changed = gangneung.filter((item) => item.planned !== item.actual);

export const budget = { planned: 400000, actual: 384600 };
export const diff = budget.planned - budget.actual;
