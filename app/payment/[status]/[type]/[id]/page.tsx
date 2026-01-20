import React from 'react'
import PaymentSuccess from './PaymentSuccess';

interface PageProps {
    params: {
        status: string;
        type: string;
        id: string;
    }
}
export default async function page({params}:PageProps) {
  const {status, type, id} = await params;
  return (
    <PaymentSuccess status={status} type={type} id={id} />
  )
}
