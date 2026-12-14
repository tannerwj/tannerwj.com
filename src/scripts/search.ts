const normalize = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function searchFor(query: string) {
  const terms = normalize(query).trim().split(/\s+/);
  return (text: string) => {
    const value = normalize(text);
    return terms.every((term) => value.includes(term));
  };
}
