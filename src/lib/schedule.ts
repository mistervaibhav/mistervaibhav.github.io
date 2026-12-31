export const TASKS = [
  { name: 'Fix the bug', arrives: 0, hours: 6 },
  { name: 'Answer email', arrives: 1, hours: 3 },
  { name: 'Write a post', arrives: 2, hours: 4 },
  { name: 'Make chai', arrives: 3, hours: 1 },
  { name: 'Take a nap', arrives: 4, hours: 2 },
];

export const TOTAL = TASKS.reduce((sum, task) => sum + task.hours, 0);

export const POLICIES = {
  fcfs: { label: 'First come, first served', note: 'Tasks run in the order they show up.' },
  sjf: { label: 'Shortest job first', note: 'The quickest waiting task goes next, and runs to the end.' },
  srtf: { label: 'Shortest time left', note: 'A quicker task can interrupt whatever is running.' },
  rr: { label: 'Round robin', note: 'Everyone gets two hours, then goes to the back of the queue.' },
} as const;

export type Policy = keyof typeof POLICIES;

/** For each task, the hours of the day it runs in. */
export function schedule(policy: Policy): number[][] {
  const slots: number[][] = TASKS.map(() => []);
  const left = TASKS.map((task) => task.hours);
  const queue: number[] = [];
  let running: number | undefined;
  let turn = 0;

  for (let now = 0; now < TOTAL; now++) {
    TASKS.forEach((task, i) => task.arrives === now && queue.push(i));

    const preempted =
      running !== undefined && (policy === 'srtf' || (policy === 'rr' && turn === 2));
    if (preempted) {
      // A tie keeps the current task running under shortest-time-left.
      if (policy === 'srtf') queue.unshift(running!);
      else queue.push(running!);
      running = undefined;
    }

    if (running === undefined) {
      if (policy === 'sjf' || policy === 'srtf') queue.sort((a, b) => left[a] - left[b]);
      running = queue.shift();
      turn = 0;
    }
    if (running === undefined) continue;

    slots[running].push(now);
    turn++;
    if (--left[running] === 0) running = undefined;
  }
  return slots;
}

export const finish = (slots: number[]) => slots[slots.length - 1] + 1;

export const averageWait = (all: number[][]) =>
  all.reduce((sum, slots, i) => sum + finish(slots) - TASKS[i].arrives - TASKS[i].hours, 0) /
  all.length;

/** Rounds only the ends of each continuous run of hours. */
export const edges = (slots: number[], i: number) =>
  [slots[i - 1] !== slots[i] - 1 && 'start', slots[i + 1] !== slots[i] + 1 && 'end']
    .filter(Boolean)
    .join(' ');
