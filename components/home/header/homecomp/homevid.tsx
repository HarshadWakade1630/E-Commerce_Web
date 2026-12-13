
// export default function HomeHeaderVid() {
//     return (
//         <>
//             <div className="inset-0 absolute -z-10">
//                 <video autoPlay loop muted playsInline disablePictureInPicture controlsList="nodownload"
//                     className="absolute w-[100%] h-screen block pointer-events-none object-cover">
//                     <source src={'https://res.cloudinary.com/dnqbr6fyr/video/upload/v1797182004/download_ipstpw.mp4'} type="video/mp4" />
//                 </video>
//             </div>
//         </>
//     )
// }


//bg-video absolute w-[100%] h-screen block pointer-events-none object-cover
// absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover

export default function HomeHeaderVid() {
  return (
    <div className="inset-0 absolute -z-10 overflow-hidden pointer-events-none bg-black">
      <img
        src="https://res.cloudinary.com/dnqbr6fyr/image/upload/v1785436560/pizza_gwanx7.jpg"
        alt=""
        aria-hidden="true"
        className="w-full h-screen block object-cover object-[18%_50%] md:-translate-x-24 scale-95 transition-transform"
      />
      {/* Darken the right side so text sits on clean dark space */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/55 to-black/90"
      />
    </div>
  )
}
