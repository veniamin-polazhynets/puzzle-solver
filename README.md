# Puzzle Solver

A CLI tool written in TypeScript for finding the longest possible chain of fragments where the last two digits of one fragment match the first two digits of the next, using each fragment at most once.

## How It Works

The program groups all fragments in a `Map` by their first two digits to quickly find matching neighbors. Then, it uses a depth-first search (DFS) with backtracking to check all valid paths without reusing fragments and finds the longest chain. Finally, it joins the chosen fragments into a single string, removing the overlapping connections of two digits.

## Setup

1. First of all, clone the repository:

```bash
git clone https://github.com/veniamin-polazhynets/puzzle-solver
cd puzzle-solver
```

2. Install dependencies:

```bash
yarn install
```

3. Run the solver with an input file:

```bash
yarn start <path-to-file>
```

4. Run unit tests:

```bash
yarn test
```

## Credits

I was not familiar with graph search and backtracking before this task. I used an AI assistant as a mentor to learn DFS, recursion and backtracking, and to review my code. The solution and tests were written by me.
