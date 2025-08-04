import Image from "next/image";
import Link from "next/link";

type Category = {
  name: string;
  image: string;
  slug: string;
};

type CategoryGridProps = {
  categories: Category[];
};

export default function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid w-full grid-cols-2 justify-items-center gap-x-4 gap-y-8 pt-6 sm:grid-cols-4 md:gap-x-6">
      {categories.map((category) => (
        <Link
          href={`/gemStones/${category.slug}`}
          key={category.name}
          className="group w-full max-w-36 text-center"
        >
          <div className="relative aspect-square overflow-hidden rounded-lg">
            <Image
              src={category.image}
              alt={category.name}
              fill
              sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 18vw"
              className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
            />
          </div>
          <h3 className="mt-3 font-semibold text-gray-700">{category.name}</h3>
        </Link>
      ))}
    </div>
  );
}