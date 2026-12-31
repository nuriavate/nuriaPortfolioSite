import ProcessCarousel from "../carrousel";
import DetailSection from "../detailSection";
import DoubleImage from "../doubleImage";
import FullImage from "../Fullimage";
import VideoEmbed from "../videoEmbed";
import { projects } from "../../constants/projectsData";
import RelatedProjects from "../relatedProjects";

export default function KitchenHunt() {

       const homeProjects = projects.filter(
            (p) => p.id === 4 || p.id === 5
        );

    const processItems = [
        {
            imageSrc: "/imatges/KitchenHunt/lev1.webp",
            title: "1. Level 1 (Tutorial)",
            text: "The player needs to collect bread and tomato to prepare 'pa amb tomàquet'.",
        },
        {
            imageSrc: "/imatges/KitchenHunt/lev2.webp",
            title: "2. Level 2",
            text: "This level takes place in the dish pit. The player needs to collect bread, cheese, butter, and ham to make a sandwich.",
        },
        {
            imageSrc: "/imatges/KitchenHunt/lev3.webp",
            title: "3. Level 3",
            text: "This level takes place on the kitchen line. The player needs to collect tomatoes, pasta, meat, flour, and milk to cook lasagna.",
        },
    ];
    return (
        <div>
            <DetailSection
                titleh1={"The Plot"}
                rightContent={
                    <p className="font-manrope">
                        Jeff owns a kitchen that Klauss assumes he will inherit, as he is his only son. However, Jeff realises that Klauss is not taking cooking or his future seriously and decides to give him an ultimatum. If he fails to help grow the business, he won’t even be welcome to eat there. Klauss must step up and complete every task as quickly as possible to secure his place and avoid being left with nothing. As the pressure builds, Klauss becomes increasingly overwhelmed, and his anxiety turns every challenge into something much bigger—almost like an entire world of its own.
                    </p>
                }
            />
            <VideoEmbed videoId={"v0rCEaGLmX0"} title="Kitchen Hunt"></VideoEmbed>
            <hr className="my-4 border-t border-[#270400]/10" />
          
            <ProcessCarousel title="The Level Design" items={processItems}></ProcessCarousel>
            <hr className="my-4 border-t border-[#270400]/10" />
            <DetailSection titleh1={"Characters"}></DetailSection>
            <FullImage src={"/imatges/KitchenHunt/character.webp"} alt={"Klauss from the front, back, side and three-quarter view, as 2D drawings next to the 3D model"}></FullImage>
            <DoubleImage src1={"/imatges/KitchenHunt/turnaroundklauss.webp"} src2={"/imatges/KitchenHunt/jeffv2.webp"} alt1={"Animated turnaround of Klauss, a curly-haired boy with a chef's hat and a white apron"} alt2={"Drawing of Jeff, an older chef with a tall hat and a big grey moustache"}></DoubleImage>
            <hr className="my-4 border-t border-[#270400]/10" />
            <DetailSection titleh1={"The Scene"}></DetailSection>
            <div className="space-y-4">  
                <FullImage src={"/imatges/KitchenHunt/game1.webp"} alt={"Game over screen with buttons to go home or try again"}></FullImage>
                <FullImage src={"/imatges/KitchenHunt/game2.webp"} alt={"Klauss climbing a checked kitchen cloth to reach the worktop"}></FullImage>
                <FullImage src={"/imatges/KitchenHunt/game3.webp"} alt={"Klauss on the kitchen floor beside a cardboard box bigger than he is"}></FullImage>
                <FullImage src={"/imatges/KitchenHunt/game4.webp"} alt={"Klauss standing on a sponge in the sink, with a list of sandwich ingredients to collect"}></FullImage>
                <FullImage src={"/imatges/KitchenHunt/game5.webp"} alt={"Klauss on top of a mug in a steaming dish rack"}></FullImage></div>
  <hr className="space-y-4 border-t border-[#270400]/10" />
            <RelatedProjects items={homeProjects} />
        </div>
    );
}
