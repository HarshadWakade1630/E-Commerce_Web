export default function HomeHeaderVid() {
    const videoSrc =
        "https://res.cloudinary.com/dnqbr6fyr/video/upload/v1797185256/2627bbed9d6c068e50d2aadcca11ddbb1743095810_y1y0qk.mp4";
    const posterSrc =
        "https://res.cloudinary.com/dnqbr6fyr/video/upload/so_0,f_jpg,q_auto/v1797185256/2627bbed9d6c068e50d2aadcca11ddbb1743095810_y1y0qk.jpg";

    return (
        <div className="inset-0 absolute -z-10 overflow-hidden bg-neutral-950">
            <video
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                poster={posterSrc}
                disablePictureInPicture
                controlsList="nodownload"
                className="w-full h-full block pointer-events-none object-cover bg-neutral-950"
            >
                <source src={videoSrc} type="video/mp4" />
            </video>

            {/* Subtle dark shade */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/35 to-black/55 pointer-events-none" />
        </div>
    );
}