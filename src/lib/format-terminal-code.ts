// Remove the source margin while keeping indentation inside the example.
export function format_code(code: string): string {
  const lines = code.replace(/\r\n?/g, "\n").split("\n");
  const first = lines.findIndex(line => /\S/.test(line));
  if (first === -1) return "";

  let end = lines.length;
  while (!lines[end - 1].trim()) end--;

  const content = lines.slice(first, end);
  const margins = content.filter(line => line.trim()).map(line => line.match(/^[\t ]*/)![0]);
  let prefix = margins[0];
  for (const margin of margins) {
    while (!margin.startsWith(prefix)) prefix = prefix.slice(0, -1);
  }
  return content.map(line => line.trim() ? line.slice(prefix.length) : "").join("\n");
}
