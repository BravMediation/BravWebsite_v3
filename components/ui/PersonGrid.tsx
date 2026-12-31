import Image from "next/image";
import type { Person } from "@/lib/content/team";

const columns = { 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" };

/** Photos with names and titles. Photo size comes from --avatar-size in globals.css. */
export default function PersonGrid({
  people,
  perRow = 4,
}: {
  people: Person[];
  /** People per row on large screens. */
  perRow?: keyof typeof columns;
}) {
  return (
    <ul className={`grid grid-cols-2 sm:grid-cols-3 ${columns[perRow]} gap-x-6 gap-y-12`}>
      {people.map((person) => (
        <li key={person.name + person.title} className="flex flex-col items-center text-center">
          <Image
            src={person.img}
            alt=""
            width={192}
            height={192}
            className="size-(--avatar-size) rounded-full object-cover grayscale border-2 border-brav-sand-mid mb-4"
          />
          <h3 className="type-title">{person.name}</h3>
          <p className="type-body">{person.title}</p>
        </li>
      ))}
    </ul>
  );
}
