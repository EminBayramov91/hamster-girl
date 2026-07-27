import {Header} from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import {Hero} from "@/components/Hero/Hero";
import {FindMeSection} from "@/components/FindMeSection/FindMeSection";
import {AboutSection} from "@/components/AboutSection/AboutSection";
import {FeaturedSection} from "@/components/FeaturedSection/FeaturedSection";
import {FromYouSection} from "@/components/FromYouSection/FromYouSection";
import {PlushSection} from "@/components/PlushSection/PlushSection";

export default function Home() {
    return (
        <>
            <Header/>

            <main>
                <Hero/>
                <FeaturedSection/>
                <FindMeSection/>
                <AboutSection/>
                <FromYouSection/>
                <PlushSection/>
            </main>
            <Footer/>
        </>
    );
}
