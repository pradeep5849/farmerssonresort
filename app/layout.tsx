import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {title:"Farmers Son Resort | A Nature-Led Escape",description:"Discover a peaceful resort escape surrounded by nature. Explore stays, experiences, and plan your visit to Farmers Son Resort.",robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
