import { sortHeroesByHealth } from "../js/sortHeroes";

describe("sortHeroesByHealth function", () => {
  it("should sort heroes by health in descending order", () => {
    const heroes = [
      { name: "мечник", health: 10 },
      { name: "маг", health: 100 },
      { name: "лучник", health: 80 },
    ];

    const sortedHeroes = [
      { name: "маг", health: 100 },
      { name: "лучник", health: 80 },
      { name: "мечник", health: 10 },
    ];

    expect(sortHeroesByHealth(heroes)).toEqual(sortedHeroes);
  });

  it("should return an empty array if there are no heroes", () => {
    expect(sortHeroesByHealth([])).toEqual([]);
  });

  it("should handle a single hero", () => {
    const heroes = [{ name: "маг", health: 50 }];
    expect(sortHeroesByHealth(heroes)).toEqual(heroes);
  });
});
