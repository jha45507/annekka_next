import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import {Captions, Fullscreen, Thumbnails, Zoom } from "yet-another-react-lightbox/plugins";
import "yet-another-react-lightbox/plugins/thumbnails.css";

export default function ImageLightbox({ open, setOpen, images,index=0 }: any) {

  // const imagesWithURL = images?.map((url)=>{
  //   return {src: "/"+url,title:"",description:""}
  // })

  // console.log(imagesWithURL)

  // console.log(images)

  return (
    <div>

      <Lightbox
        plugins={[Captions,Fullscreen,Thumbnails,Zoom]}
        open={open}
        close={() => setOpen(false)}
        index={index}           //For index of slice
        slides={images.map(({ url, title, description }: any) => ({ src: url,title,description }))}
        labels={{ Next: "Next slide", Previous: "Previous Slide" }}
        styles={{
          root: { backgroundColor: "black", opacity: ".95" },
          container: { backgroundColor: "transparent", zIndex: 12 },
          slide: { zIndex: 123 },
          captionsDescription:{textAlign:"center"}
        }}

      />
    </div>
  );
}