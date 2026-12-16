"use client";

import { useEffect, useState } from "react";
import HomeAcc from "./homecomp/homeacc";
import HomeContainer from "./homecomp/homecontent/homecontainer";
import HomeHeaderVid from "./homecomp/homevid";

export default function HomeHeader() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            // Reaches full curve after scrolling 300px
            const ratio = Math.min(window.scrollY / 300, 1);
            setProgress(ratio);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Starts at 0px (sharp rectangle) and curves up to 64px on scroll
    const bottomRadius = `${Math.round(progress * 64)}px`;

    return (
        <header
            style={{
                borderBottomLeftRadius: bottomRadius,
                borderBottomRightRadius: bottomRadius,
            }}
            className="m-0 p-0 w-full h-screen flex flex-col justify-between items-center overflow-hidden scroll-smooth relative transition-[border-radius] duration-75 ease-out"
        >
            <HomeHeaderVid />
            <HomeAcc />
            <HomeContainer />
        </header>
    );
}