// components/ClientOnlyModalController.tsx
"use client";

import React, { useState } from "react";

type Props = {
  children: (props: {
    showModal: boolean;
    openModal: () => void;
    closeModal: () => void;
  }) => React.ReactNode;
};

export default function     ClientOnlyModalController({ children }: Props) {
  const [showModal, setShowModal] = useState(false);

  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  return <>{children({ showModal, openModal, closeModal })}</>;
}
