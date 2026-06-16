import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins  } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ReduxProvider from "@/context/provider";
import Footer from "@/components/common/Footer";
import IsLive from "@/utils/IsLive";
import UserSessions from "@/auth/UserSessions";
import Script from "next/script";
import { ConfirmProvider } from "@/components/Confirmbox/ContextBox";
import { AlertProvider } from "@/components/alertBox/AlertProvider";
import { LocalBusinessSchema } from "@/schemas/LocalBusinessSchema";
import OfferPopUp from "@/components/offerPopOp/OfferPopUp";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: [
    '100', '200', '300', '400', '500', 
    '600', '700', '800', '900'
  ],
  style: ['normal', 'italic'],
  variable: '--font-poppins', // For Tailwind CSS
  display: 'swap',
})

const Organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Annekaa Heights",
  "url": " https://www.annekaaheights.com/",
  "logo": "https://www.annekaaheights.com/logo/annekaa-heights-logo.png",
  "sameAs": [
    "https://x.com/Annekaa_Heights",
    " https://www.instagram.com/annekaaheights/",
    " https://www.youtube.com/@annekaaheights",
    " https://www.facebook.com/annekaaheights"
  ]
}

export const metadata: Metadata = {
     title: "Annekaa Heights | Spiritual Retreat & Wellness Center",
     description: "Welcome to Annekaa Heights, a premier spiritual retreat center offering yoga, meditation, wellness programs, and comfortable accommodations in a serene environment.",
 
     alternates: {
       canonical: "https://www.annekaaheights.com",
     },
 
     robots: {
       index: IsLive(),
       follow: IsLive(),
     },
 
     openGraph: {
       locale: "en_US",
       type: "website",
       url:"https://www.annekaaheights.com",
       siteName: "Annekaa Heights",
 
       title: "Annekaa Heights | Spiritual Retreat & Wellness Center",
       description: "Welcome to Annekaa Heights, a premier spiritual retreat center offering yoga, meditation, wellness programs, and comfortable accommodations in a serene environment.",
 
       images: [
         {
           url: "https://www.annekaaheights.com/images/herobanner/book-annekaa-heights-now.jpg",
           width: 1200,
           height: 630,
         },
       ],
     },
 
     twitter: {
       card: "summary_large_image",
       site: "@Annekaa_Heights",
       title: "Annekaa Heights | Spiritual Retreat & Wellness Center",
       description: "Welcome to Annekaa Heights, a premier spiritual retreat center offering yoga, meditation, wellness programs, and comfortable accommodations in a serene environment.",
        images:[ "https://www.annekaaheights.com/images/herobanner/book-annekaa-heights-now.jpg ","https://www.annekaaheights.com/logo/annekaa-heights-logo.png"],
     },
 
     keywords:[
       "Annekaa Heights",
     ],
 
     // category: "ecommerce",
 
     other: {
       "article:publisher": "https://www.facebook.com/annekaaheights",
       "twitter:domain": "annekaaheights.com",
       "twitter:url":"https://www.annekaaheights.com", 
     },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const GA_MEASUREMENT_ID = 'G-PLCVL22DRV';
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="bFGAxsDiv8w8iMLWt-FZbZdeEk1Rb4wbLr9XXiFLVoA" />
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-PLCVL22DRV"></script>

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || []; 
            function gtag(){dataLayer.push(arguments);} 
            gtag('js', new Date()); 
            
            gtag('config', '${GA_MEASUREMENT_ID}');
          `
          }
        </Script>

        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-17356268700"></script>

        <script>
         {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', 'AW-17356268700');`
          }
        </script>

        <Script id="google-ads">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', 'AW-17356268700');
          `}
        </Script>
    
        {/* Organization Schema */}
        {
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(Organization),
            }}
          />
        }
        {/* Local Business Schema */}
        {
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(LocalBusinessSchema),
            }}
          />
        }

        {/* Meta Pixel Code */}
        <Script id="facebook-pixel-1" strategy="afterInteractive">
          {` 
          !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1248217280715025');
            fbq('track', 'PageView');

            `}
        </Script>

        <noscript><img height="1" width="1" style={{ display: "none" }}
          src="https://www.facebook.com/tr?id=1248217280715025&ev=PageView&noscript=1"
        /></noscript>
        {/* <!-- End Meta Pixel Code --> */}

        <script src="https://t.contentsquare.net/uxa/387e7a210f058.js"></script>

      </head>
      <body className={`${poppins.variable} antialiased`} >

        {/* <!-- Google Tag Manager (noscript) --> */}
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WFP6S6ZX"
          height="0" width="0" style={{ display: "none", visibility: "hidden" }}></iframe></noscript>
        {/* <!-- End Google Tag Manager (noscript) --> */}

        <ReduxProvider>
          <UserSessions />
          <Navbar />
          <OfferPopUp />
          <ConfirmProvider>
            <AlertProvider>
            {children}
            </AlertProvider>
          </ConfirmProvider>
          <Footer />
        </ReduxProvider>
        <div className="hidden"><a href="/sitemap.html"></a></div>
      </body>
    </html>
  );
}
