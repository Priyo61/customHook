import { atom, selector } from "recoil";
export const networkAtom = atom({
  key: "networkAtom",
  default: 103,
});
export const jobAtom = atom({
  key: "jobAtom",
  default: 1,
});
export const messageAtom = atom({
  key: "messageAtom",
  default: 2,
});
export const notificationAtom = atom({
  key: "notificationAtom",
  default: 3,
});

export const finalCount = selector({
  key: "finalCount",
  get: ({ get }) => {
    const networkAtomCount = get(networkAtom);
    const jobAtomCount = get(jobAtom);
    const messageAtomCount = get(messageAtom);
    const notificationAtomCount = get(notificationAtom);
    return (
      networkAtomCount + jobAtomCount + messageAtomCount + notificationAtomCount
    );
  },
});
