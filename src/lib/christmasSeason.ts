/** Sezonul de sărbători: 1 decembrie – 7 ianuarie (inclusiv). */
export const isChristmasSeason = (d: Date = new Date()) => {
  const m = d.getMonth(), day = d.getDate();
  return m === 11 || (m === 0 && day <= 7);
};
