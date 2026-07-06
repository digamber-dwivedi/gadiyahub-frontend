// components/WhoBuySwiperCard.tsx
import Image from "next/image";
import React from "react";
import type { WhoBuyCardProps } from "../types/brandType";

const WhoBuySwiperCard = ({ image }: WhoBuyCardProps) => {
  return (
    <section>
      <Image src={image} alt="image" width={320} height={284} />
    </section>
  );
};

export default WhoBuySwiperCard;
