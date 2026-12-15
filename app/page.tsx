export const dynamic = 'force-dynamic';
export const revalidate = 0;
import HomeHeader from "@/components/home/header/header";
import HomeSection from "@/components/home/main/homesection";
import HomeFooter from "@/components/home/footer/footer";


export default function Food() {
  return (
    <>
      <HomeHeader />
      <HomeSection />
      <HomeFooter />
    </>
  )
}
