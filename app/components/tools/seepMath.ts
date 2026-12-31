// Largest set of loose cards one card can pick up in Seep: groups that each add up to its value and share no card.
export function bestCapture(floor: number[], value: number): number[][] {
  let best: number[][] = [];
  const size = (g: number[][]) => g.reduce((n, x) => n + x.length, 0);
  const walk = (left: number[], groups: number[][]) => {
    if (size(groups) > size(best)) best = groups;
    if (!left.length || size(groups) + left.length <= size(best)) return;
    const [first, ...rest] = left;
    for (let mask = 0; mask < 1 << rest.length; mask++) {
      const group = [first, ...rest.filter((_, i) => mask & (1 << i))];
      if (group.reduce((a, b) => a + b, 0) === value) walk(rest.filter((_, i) => !(mask & (1 << i))), [...groups, group]);
    }
    walk(rest, groups);
  };
  walk(floor, []);
  return best;
}
