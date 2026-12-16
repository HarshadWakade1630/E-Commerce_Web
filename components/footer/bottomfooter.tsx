import Image from "next/image"

export default function BFooter() {
    return (
        <>
            <div className="mt-[24px] text-center">
                <p className="text-white text-[14px] font-[600] mb-[12px]">Download Our App</p>

                <div className="inline-flex items-center justify-center gap-[10px]">
                    <a className="inline-flex items-center justify-center w-[105px] h-[32px] sm:w-[115px] sm:h-[35px] lg:w-[125px] lg:h-[38px] rounded-[6px] transition-[transform,box-shadow] duration-[250ms] ease-in-out hover:-translate-y-[2px] hover:shadow-[0_3px_8px_rgba(0,0,0,.15)] cursor-pointer">
                        <Image
                            className="w-full h-full object-contain block pointer-events-none"
                            src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                            alt="Get it on Google Play"
                            width={125}
                            height={38}
                        />
                    </a>

                    <a className="inline-flex items-center justify-center w-[105px] h-[32px] sm:w-[115px] sm:h-[35px] lg:w-[125px] lg:h-[38px] rounded-[6px] transition-[transform,box-shadow] duration-[250ms] ease-in-out hover:-translate-y-[2px] hover:shadow-[0_3px_8px_rgba(0,0,0,.15)] cursor-pointer">
                        <Image
                            className="w-full h-full object-contain block pointer-events-none"
                            src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                            alt="Download on the App Store"
                            width={125}
                            height={38}
                        />
                    </a>
                </div>
            </div>
        </>
    )
}