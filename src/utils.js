export const flagUrl = (code, width = 640) =>
  `https://flagcdn.com/w${width}/${code.toLowerCase()}.png`;

export const formatNumber = (n) => n.toLocaleString("en-US");
