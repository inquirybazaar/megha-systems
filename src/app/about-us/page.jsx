import React from 'react'
import About from './About'

export const metadata = {
  title: "About Megha Systems | Toilet Cubicle Manufacturer in India",
  description:
    "Discover Megha Systems, established in 2012. Learn about our expertise in toilet cubicle manufacturing, restroom partitions and professional installation.",
  keywords: ["About Megha Systems"],
  alternates: {
    canonical: "/about-us",
  },
};

export default function page() {
    return (
        <About />
    )
}
