export default function HomeHeaderVid() {
    return (
        <div className="inset-0 absolute -z-10 overflow-hidden">
            <video
                autoPlay
                loop
                muted
                playsInline
                disablePictureInPicture
                controlsList="nodownload"
                className="w-full h-screen block pointer-events-none object-cover"
            >
                <source
                    src="https://res.cloudinary.com/dnqbr6fyr/video/upload/v1797185256/2627bbed9d6c068e50d2aadcca11ddbb1743095810_y1y0qk.mp4"
                    type="video/mp4"
                />
            </video>

            {/* Subtle dark shade */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/35 to-black/55 pointer-events-none" />
        </div>
    );
}


//bg-video absolute w-[100%] h-screen block pointer-events-none object-cover
// absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover
