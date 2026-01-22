'use client';
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const pathname  = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);

  }, [pathname]);


  return null
}