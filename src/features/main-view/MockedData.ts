export type Member = {
  id: number;
  nickname: string;
  best_gvg: number;
  last_gvg: number;
  best_gr: number;
  last_gr: number;
  tech_contribution: number;
  first_team: number | null;
  second_team: number | null;
  third_team: number | null;
  status: 1;
};

export const mockedMembers: Member[] = [
  {
    id: 1,
    nickname: "_Midnight_",
    best_gvg: 31,
    last_gvg: 31,
    best_gr: 100,
    last_gr: 17,
    tech_contribution: 462175,
    first_team: 41.1,
    second_team: 39.1,
    third_team: 41.1,
    status: 1,
  },
  {
    id: 2,
    nickname: "_Punisher_",
    best_gvg: 17,
    last_gvg: 0,
    best_gr: 21,
    last_gr: 6,
    tech_contribution: 18789,
    first_team: 23.1,
    second_team: 33,
    third_team: null,
    status: 1,
  },
  {
    id: 3,
    nickname: "Лорд_Sekcи",
    best_gvg: 12,
    last_gvg: 9,
    best_gr: 7,
    last_gr: 6,
    tech_contribution: 5962,
    first_team: 36,
    second_team: 22.2,
    third_team: null,
    status: 1,
  },
  {
    id: 4,
    nickname: "Abdullah",
    best_gvg: 6,
    last_gvg: 0,
    best_gr: 12,
    last_gr: 3,
    tech_contribution: 54997,
    first_team: 24,
    second_team: 16.8,
    third_team: null,
    status: 1,
  },
  {
    id: 5,
    nickname: "Abo Nawaf",
    best_gvg: 55,
    last_gvg: 43,
    best_gr: 20,
    last_gr: 15,
    tech_contribution: 121376,
    first_team: 47.9,
    second_team: 37.4,
    third_team: 34.3,
    status: 1,
  },
  {
    id: 6,
    nickname: "Alauci cus",
    best_gvg: 55,
    last_gvg: 43,
    best_gr: 20,
    last_gr: 15,
    tech_contribution: 121376,
    first_team: 47.9,
    second_team: 37.4,
    third_team: 34.3,
    status: 1,
  },
];
