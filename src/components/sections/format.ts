// Small display helpers shared by the content sections. They only reshape data-file strings.

/** "Indian Institute of Information Technology, Nagpur" -> "IIIT Nagpur". Returns the input when there is no comma. */
export function shortSchool(school: string) {
  const [institute, city] = school.split(", ");
  if (!city) return school;
  const initials = institute
    .split(" ")
    .filter((w) => /^[A-Z]/.test(w))
    .map((w) => w[0])
    .join("");
  return `${initials} ${city}`;
}

/** "B.Tech in Computer Science" -> "b-tech-in-computer-science" (used as an `ls`-style directory name). */
export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Splits "Name — Subtitle" into its two halves. */
export function splitTitle(name: string): [string, string | undefined] {
  const [head, ...rest] = name.split(" — ");
  return [head, rest.length ? rest.join(" — ") : undefined];
}
