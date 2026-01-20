import React from 'react'
import BannerPrimary from '../../components/common/BannerPrimary'
import RestaurantContant from './RestaurantContant'
import RestaurantMenu from './RestaurantMenu'

const RestaurantPage = () => {
  return (
    <>
      <BannerPrimary url={"/images/facilities/restaurant-banner.png"} />
      <RestaurantContant />
      <RestaurantMenu />
    </>
  )
}

export default RestaurantPage