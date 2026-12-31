/** Short points, each with an accent line on its left. */
export default function AccentList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {items.map((item) => (
        <li key={item} className="type-body border-l-4 border-brav-teal pl-4">{item}</li>
      ))}
    </ul>
  );
}
