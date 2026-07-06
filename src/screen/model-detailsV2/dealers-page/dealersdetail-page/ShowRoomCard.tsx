import Link from "next/link";
import { MdOutlineCall, MdOutlineEmail } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { FaRegMap } from "react-icons/fa";
import type { Showroom } from "../types/Dealerstype";

interface Props {
  showroom: Showroom;
}

const ShowroomCard = ({ showroom }: Props) => {
  return (
    <div className="bg-white p-[16px_12px] md:p-4 xl:p-5 rounded-lg md:rounded-xl drop-shadow-lg flex flex-col gap-3 md:gap-4 h-fit w-full">
      <h3 className="text-base sm:text-lg md:text-xl font-medium">
        {showroom.name}
      </h3>

      <ul className="flex flex-col gap-2">
        <Link href={`tel:${showroom.phone}`}>
          <li className="text-[#566166] text-sm md:text-base flex items-center gap-2">
            <MdOutlineCall className="text-base" />
            {showroom.phone}
          </li>
        </Link>

        <Link href={`mailto:${showroom.email}`}>
          <li className="text-[#566166] text-sm md:text-base flex items-center gap-2">
            <MdOutlineEmail className="text-base" />
            {showroom.email}
          </li>
        </Link>

        <li className="text-[#566166] text-sm md:text-base flex items-center gap-2">
          <IoLocationOutline className="text-base" />
          {showroom.address}
        </li>
      </ul>

      <div className="bg-[#E8EEF5] w-full h-[2px]"></div>

      <div className="flex max-sm:flex-col sm:items-center sm:justify-between gap-3">
        {/* View on Map */}
        <Link
          href={showroom.mapUrl}
          target="_blank"
          className="w-full sm:max-w-[250px]"
        >
          <button className="w-full text-sm md:text-base bg-[#E8EEF5] py-2 md:py-3 rounded-lg inline-flex items-center justify-center  gap-2 px-4">
            View on Map{" "}
            <span>
              <FaRegMap />
            </span>
          </button>
        </Link>

        <Link href={showroom.mapUrl} target="_blank">
          <button className=" flex items-center  gap-2 text-xs md:text-sm text-[#566166]">
            <IoLocationOutline className="text-base" />
            2.4 miles away
          </button>
        </Link>
      </div>
    </div>
  );
};

export default ShowroomCard;
