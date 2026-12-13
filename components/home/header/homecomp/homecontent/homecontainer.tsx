'use client'

export default function HomeContainer() {
  const Scroll = () => {
    const nextSection = document.getElementById('homesec')
    if (nextSection) {
      nextSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  }

  return (
    <>
      <div className="header-container w-full max-w-[92vw] sm:max-w-2xl md:max-w-4xl mx-auto px-4 sm:px-6 justify-center items-center text-center flex flex-col gap-2.5 sm:gap-3.5 text-white mb-[4%] sm:mb-[2%]">
        <div className="header-logo w-full text-[#f3fcfe] cursor-default select-none">
          <h1 className="text-center leading-[0.92] tracking-[-0.03em] text-[clamp(3.25rem,14vw,11rem)] font-black font-1 drop-shadow-[0_6px_24px_rgba(0,0,0,0.9)]">
            Batataa
          </h1>
        </div>
        <div className="header-containerp w-full font-bold flex flex-col justify-center items-center text-center gap-1.5 sm:gap-1 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
          <p className="header-containerpall tracking-[0.5px] sm:tracking-[1px] text-center text-sm sm:text-lg md:text-2xl leading-snug sm:leading-[28px] w-full font-2">
            #Most trustable food website in India
          </p>
          <p className="header-containerpall tracking-[0.5px] sm:tracking-[1px] text-center text-sm sm:text-lg md:text-2xl leading-snug sm:leading-[28px] w-full font-2">
            The New Industry Of Food factory
          </p>
          <p className="header-containerpall tracking-[0.5px] sm:tracking-[1px] text-center text-sm sm:text-lg md:text-2xl leading-snug sm:leading-[28px] w-full font-2 header-containerplast text-[#f0d04b]">
            Saves time &amp; easy to use anytime anywhere
          </p>
        </div>
        <div
          className="header-btncontainer mt-2 sm:mt-[10px] w-full flex justify-center items-center"
          id="header-btncontainer"
          role="button"
        >
          <div
            className="header-sdBtn font-4 py-1.5 px-3 text-xs sm:text-sm md:text-base font-extrabold font-med text-white flex justify-center items-center cursor-pointer drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
            onClick={Scroll}
            id="scroll-down"
          >
            <span className="inline-block animate-bounce tracking-wide">
              Scroll down to explore
            </span>
          </div>
        </div>
      </div>
    </>
  )
}
