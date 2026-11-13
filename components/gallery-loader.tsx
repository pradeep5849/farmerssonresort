"use client";
import dynamic from "next/dynamic";

// Keep the interactive photo catalogue out of non-gallery page bundles.
// SSR stays enabled so the original photographs and captions remain in HTML.
export default dynamic(() => import("./gallery"));
