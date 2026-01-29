export default function TwitterMeta({title, description, image }: {title: string, description: string, image?: string[],}){
    return {
       card: "summary_large_image",
       site: "@Annekaa_Heights",
       title: title || "Annekaa Heights, A Blissful Retreat for Spiritual Escapes",
       description: description || "Find peace and relaxation at Annekaa Heights, where spiritual growth and wellness meet luxurious accommodations and personalized services.",
       images: image || [ "https://www.annekaaheights.com/images/herobanner/book-annekaa-heights-now.jpg ","https://www.annekaaheights.com/logo/annekaa-heights-logo.png"],
     }
}