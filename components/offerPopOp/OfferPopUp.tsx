"use client";

import { useEffect, useState } from "react";
import { IoIosCloseCircleOutline } from "react-icons/io";
import Img from "../Image";
import Link from "next/link";

export default function OfferPopUp() {
  const expiryDate = "2026-07-31";
  const currentDate = new Date().toISOString().split("T")[0];

  const [isOpen, setIsOpen] = useState(false);
  const [showCloseBtn, setShowCloseBtn] = useState(false);

  function closePopUp() {
    localStorage.setItem("offerPopUp", currentDate);
    setIsOpen(false);
  }

  // Step 1: after 5s, show the popup (unless already seen today)
  useEffect(() => {
    const offerPopUp = localStorage.getItem("offerPopUp");
    if (offerPopUp === currentDate) return;

    const showTimer = setTimeout(() => {
      setIsOpen(true);
    }, 5000);

    return () => clearTimeout(showTimer);
  }, []);

  // Step 2: once the popup is open, wait another 5s before revealing the close button
  useEffect(() => {
    if (!isOpen) return;

    const closeBtnTimer = setTimeout(() => {
      setShowCloseBtn(true);
    }, 2000);

    return () => clearTimeout(closeBtnTimer);
  }, [isOpen]);

  if (currentDate > expiryDate || !isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/80">
      <div className="flex h-full w-full items-center justify-center p-4">
        <div className="relative inline-block">
          {showCloseBtn && (
            <button
              type="button"
              onClick={closePopUp}
              aria-label="Close"
              className="absolute -top-3 -right-3 z-10 cursor-pointer"
            >
              <IoIosCloseCircleOutline className="text-3xl sm:text-4xl text-white bg-black rounded-full" />
            </button>
          )}
          <Link href="/rooms" onClick={closePopUp} >
          <Img
            src="/images/offers/10_percent_off.png"
            alt="10% off"
            width={690}
            height={954}
            className="
              block
              max-w-[90vw]
              sm:max-w-[70vw]
              md:max-w-[500px]
              max-h-[85vh]
              w-auto
              h-auto
              object-contain
            "
          />
          </Link>
        </div>
      </div>
    </div>
  );
}