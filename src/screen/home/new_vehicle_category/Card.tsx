import { CardLazyImage } from "@/components/comman";
import { APP_ROUTES } from "@/shared/constants";
import Link from "next/link";

type Props = {
  name: string;
  imagePath: string;
};

const Card = ({ name, imagePath }: Props) => {
  return (
    <Link
      href={`${APP_ROUTES.NEW_VEHICLES_FILTER}?category=${encodeURIComponent(
        name,
      )}`}
      aria-label={`Explore ${name} vehicles`}
      className={`cursor-pointer select-none rounded-lg md:p-3 sm:p-2 p-1  flex flex-col justify-between overflow-hidden
          bg-white text-slate-900 shadow-md
          w-full lg:w-[200px] 
          transition-all duration-300 ease-in-out
          hover:shadow-2xl hover:scale-[1.03] group
        `}
    >
      <h3
        className={`font-semibold truncate text-xs sm:text-sm md:text-base 
       group-hover:text-primary text-gray-800
        `}
      >
        {name}
      </h3>

      <div className="sm:mt-2 mt-1 sm:mb-3  space-x-1 flex">
        <span className="sm:w-2 w-1.5 sm:h-2 h-1.5 rounded-full bg-yellow-400" />
        <span className="sm:w-2 w-1.5 sm:h-2 h-1.5 rounded-full bg-blue-500" />
        <span className="sm:w-2 w-1.5 sm:h-2 h-1.5 rounded-full bg-pink-500" />
      </div>

      <div className="flex justify-center  mt-auto">
        <CardLazyImage
          src={imagePath}
          alt={name}
          aria-hidden
          className="!object-contain "
          responsiveSizes="(max-width: 640px) 90px, (max-width: 1024px) 150px, 180px"
        />
      </div>
    </Link>
  );
};

export default Card;
