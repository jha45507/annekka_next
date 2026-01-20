import React from 'react'
import Receipt from './Receipt';

export default async function page({searchParams}: any) {
      const success = await searchParams;
  return (
    <Receipt type={success.type} id={success.id} />
  )
}
