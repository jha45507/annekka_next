import React from 'react';
import Img from '../Image';

const BannerRounded = ({ url }: any) => {
  return (
    <section 
      className="wrapper overflow-hidden !mt-10 rounded-2xl w-full  "
        
    >
      <Img src={url} alt=""  className="w-full  bg-no-repeat bg-cover  bg-center"/>


    </section>
  );
}

export default BannerRounded;