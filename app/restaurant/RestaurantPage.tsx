import React from 'react'
import BannerPrimary from '../../components/common/BannerPrimary'
import RestaurantContant from './RestaurantContant'
import RestaurantMenu from './RestaurantMenu'

const RestaurantPage = () => {
  return (
    <>
      <BannerPrimary url={"/images/facilities/resturant-annekaa-heights-1.webp"} />
      <RestaurantContant />
      <RestaurantMenu />
    </>
  )
}

export default RestaurantPage