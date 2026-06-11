export const LocalBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "Annekaa Heights",
    "@id": "https://www.annekaaheights.com",
    "url": "https://www.annekaaheights.com",
    "telephone": "+91 8272050191",
    "address": {
        "@type": "PostalAddress",
        "streetAddress": "Bhaktivedanta Swami Marg, Adjacent to Chaar Dham, Chhatikara, Vrindavan, Uttar Pradesh",
        "addressLocality": "Vrindavan",
        "addressRegion": "Uttar Pradesh",
        "postalCode": "281121",
        "addressCountry": "IN"
    },
    "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
            "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
        ],
        "opens": "00:00",
        "closes": "23:59"
    }
}