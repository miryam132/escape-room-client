// Stored in solvedContent so the server reveals the image only after a correct answer.
const imageSuffix = /\n\n!\[תמונת פתרון\]\((https:\/\/[^\s)]+)\)$/;

export function splitSolvedContent(content: string) {
  const match = imageSuffix.exec(content);
  return { text: match ? content.slice(0, match.index) : content, imageUrl: match?.[1] ?? "" };
}

export function joinSolvedContent(text: string, imageUrl: string) {
  return imageUrl ? `${text}\n\n![תמונת פתרון](${imageUrl})` : text;
}
