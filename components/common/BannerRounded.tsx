import React from 'react';

const BannerRounded = ({ url }: any) => {
  return (
    <section 
      className="wrapper overflow-hidden !mt-10 rounded-2xl w-full  "
        
    >
      <img src={url} alt=""  className="w-full  bg-no-repeat bg-cover  bg-center"/>


    </section>
  );
}

export default BannerRounded;