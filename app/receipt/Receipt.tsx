'use client'
import React, { useEffect } from "react";
import RoomBookingReceipt from "./RoomBookingReceipt";
import SpaceBookingReceipt from "./SpaceBookingReceipt";
import { useRouter } from "next/navigation";
// import RoomBookingTemplate from "../components/RoomBookingTemplate"; // Adjust path as needed

const Receipt = ({type, id}: any) => {

  const navigate = useRouter();

  // Extract query params
  // const searchParams = new URLSearchParams(location.search);
  // const urlType = searchParams.get("type");
  // const urlId = searchParams.get("id");

  // Extract from navigation state if not in URL
  // const stateType = location.state?.type;
  // const stateId = location.state?.id;

  // // Determine final values
  // const type = urlType || stateType;
  // const id = urlId || stateId;



  useEffect(() => {
    if (!type || !id) {
      navigate.push("/");
      return;
    }

  }, [type, id]);


  let ReceiptComponent = null;

  if (type === 'room') {
    ReceiptComponent = <RoomBookingReceipt id={id} />
  }else if(type === 'space'){
    ReceiptComponent = <SpaceBookingReceipt id={id}/>
  }
  
  return (
    <div>
      {ReceiptComponent}
    </div>
  );
};

export default Receipt;
