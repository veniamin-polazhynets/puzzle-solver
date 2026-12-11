export const solvePuzzle = (fragments: string[]): string => {
  if (fragments.length === 0) {
    throw new Error("Fragments list is empty");
  }

  for (const fragment of fragments) {
    const isDigitsOnly = /^\d+$/.test(fragment);
    if (!isDigitsOnly) {
      throw new Error(
        `Invalid fragment "${fragment}": must contain only digits`,
      );
    }

    if (fragment.length <= 2) {
      throw new Error("Every fragment must contain at least 3 digits");
    }
  }

  const graph = new Map<string, number[]>();

  for (let i = 0; i < fragments.length; i++) {
    const fragment = fragments[i];

    const head = fragment.slice(0, 2);

    const existing = graph.get(head);
    if (existing) {
      existing.push(i);
    } else {
      graph.set(head, [i]);
    }
  }

  const used = new Set<number>();
  const currentPath: number[] = [];
  let bestPath: number[] = [];

  const dfs = (currentIndex: number) => {
    if (currentPath.length > bestPath.length) bestPath = [...currentPath];

    const fragment = fragments[currentIndex];

    const tail = fragment.slice(-2);
    const candidates = graph.get(tail) ?? [];

    for (const nextIndex of candidates) {
      if (used.has(nextIndex)) {
        continue;
      }

      used.add(nextIndex);
      currentPath.push(nextIndex);
      dfs(nextIndex);
      currentPath.pop();
      used.delete(nextIndex);
    }
  };

  for (let i = 0; i < fragments.length; i++) {
    used.add(i);
    currentPath.push(i);
    dfs(i);
    currentPath.pop();
    used.delete(i);
  }

  let endString = "";
  const firstPuzzleElement = bestPath[0];
  endString += fragments[firstPuzzleElement];

  for (let i = 1; i < bestPath.length; i++) {
    const string = fragments[bestPath[i]];
    const cutString = string.slice(2);
    endString += cutString;
  }

  return endString;
};
