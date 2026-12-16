import type{Metadata,Viewport}from"next";
import{DM_Sans,DM_Serif_Display}from"next/font/google";
import"./globals.css";

const sans=DM_Sans({subsets:["latin"],variable:"--font-dm-sans",display:"swap"});
const serif=DM_Serif_Display({subsets:["latin"],weight:"400",variable:"--font-dm-serif",display:"swap"});

export const metadata:Metadata={title:"Unseen Atlas — A field guide to the extraordinary living world",description:"Explore overlooked habitats, remarkable species, and the small wonders that make our living world extraordinary.",applicationName:"Unseen Atlas",openGraph:{title:"Unseen Atlas",description:"A field guide to the extraordinary living world.",type:"website"}};
export const viewport:Viewport={themeColor:"#f4f1e8",width:"device-width",initialScale:1};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className={`${sans.variable} ${serif.variable}`}>{children}</body></html>}
