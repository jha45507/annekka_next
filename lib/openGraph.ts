export default function OpenGraph({title, description,url, image, }: {title: string, description: string, image?: string, url?: string| null}){ 
    return {
       locale: "en_US",
       type: "website",
       url: url || "https://www.annekaaheights.com",
       siteName: "Annekaa Heights",
 
       title: title ||"Annekaa Heights, A Blissful Retreat for Spiritual Escapes",
       description: description || "Find peace and relaxation at Annekaa Heights, where spiritual growth and wellness meet luxurious accommodations and personalized services.",
 
       images: [
         {
           url: image || "https://www.annekaaheights.com/images/herobanner/book-annekaa-heights-now.jpg",
           width: 1200,
           height: 630,
         }
         
       ]
     }
}