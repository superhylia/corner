export const readingLength = minutes => {
  const mins = parseInt(minutes, 10) || 0;
  if (mins <= 5) return "Less than 5 min";
  if (mins <= 15) return "< 5-15 min";
  if (mins <= 30) return "> 15 min";
  return "> 30 min";
};