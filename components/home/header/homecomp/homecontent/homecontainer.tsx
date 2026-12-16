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
      <div className="header-container w-full max-w-[94vw] sm:max-w-xl md:max-w-3xl lg:max-w-4xl mx-auto px-3 sm:px-6 justify-center items-center text-center flex flex-col gap-2.5 sm:gap-3 lg:gap-3.5 text-white mb-[4%] sm:mb-[2%] -translate-y-12 sm:-translate-y-8 lg:translate-y-0">
        <div className="header-logo w-full text-[#f3fcfe] cursor-default select-none">
          <h1 className="text-center leading-[0.92] tracking-[-0.03em] text-[clamp(3.75rem,16vw,9.5rem)] lg:text-[11rem] font-black font-1 drop-shadow-[0_6px_24px_rgba(0,0,0,0.9)]">
            Batataa
          </h1>
        </div>
        <div className="header-containerp w-full font-bold flex flex-col justify-center items-center text-center gap-0.5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
          <p className="header-containerpall tracking-[0.4px] sm:tracking-[0.7px] lg:tracking-[1px] text-center text-lg sm:text-xl md:text-2xl lg:text-2xl leading-[1.2] lg:leading-[27px] w-full font-2">
            #Most trustable food website in India
          </p>
          <p className="header-containerpall tracking-[0.4px] sm:tracking-[0.7px] lg:tracking-[1px] text-center text-lg sm:text-xl md:text-2xl lg:text-2xl leading-[1.2] lg:leading-[27px] w-full font-2">
            The New Industry Of Food factory
          </p>
          <p className="header-containerpall tracking-[0.4px] sm:tracking-[0.7px] lg:tracking-[1px] text-center text-lg sm:text-xl md:text-2xl lg:text-2xl leading-[1.2] lg:leading-[27px] w-full font-2 header-containerplast text-[#f0d04b]">
            Saves time &amp; easy handling understanding
          </p>
        </div>
        <div
          className="header-btncontainer mt-2 sm:mt-2.5 lg:mt-[10px] w-full flex justify-center items-center"
          id="header-btncontainer"
          role="button"
        >
          <div
            className="header-sdBtn font-4 py-1.5 px-3 lg:py-1.5 lg:px-3 text-xs sm:text-sm md:text-base lg:text-base font-extrabold font-med text-white flex justify-center items-center cursor-pointer drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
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