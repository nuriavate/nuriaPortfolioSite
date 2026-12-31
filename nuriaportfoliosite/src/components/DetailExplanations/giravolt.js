import DetailSection from "../detailSection";
import DoubleImage from "../doubleImage";
import FullImage from "../Fullimage";
import VideoEmbed from "../videoEmbed";
import { projects } from "../../constants/projectsData";
import RelatedProjects from "../relatedProjects";

export default function Giravolt() {
  const homeProjects = projects.filter(
    (p) => p.id === 6 || p.id === 4
  );

  return (
    <div>
      <DetailSection titleh1={"About the Project"} rightContent={<p className="font-manrope">Masks & Marquises is a virtual reality video game inspired by Palau Moja in Barcelona, developed in collaboration with the Agència Catalana del Patrimoni Cultural through the Giravolt programme. The project aims to spark interest in cultural heritage through immersive technology. Set during a baroque masquerade hosted by Antonio López y López, the story takes a dark turn when the Marquis suddenly dies in the middle of the event. Meanwhile, a spy sent by his enemy, Francesc Bru, is investigating him for fraud, but secretly, the spy is also a radical labour activist who sees the mission as a chance to get closer to the elite and bring down the bourgeoisie.</p>}></DetailSection>
      <hr className="my-4 border-t border-[#270400]/10" />
      <DetailSection titleh1={"Problem Statement"} rightContent={<p className="font-manrope">This project originated from a hackathon organised by the Agència Catalana del Patrimoni Cultural and CITM, where participants were challenged to create a viable and engaging technological solution to bring cultural heritage closer to the public. The challenge focused on using Giravolt 3D models to promote interaction and make heritage experiences more appealing, especially to younger audiences.</p>}></DetailSection>
      <FullImage src={"/imatges/Giravolt/foto2.webp"} alt={"Hackathon whiteboard with a diagram of game roles and sticky notes grouped by gamification, VR and AR"}></FullImage>
      <hr className="my-4 border-t border-[#270400]/10" />
      <DetailSection titleh1={"Visual Design"}></DetailSection>
      <DoubleImage src1={"/imatges/Giravolt/colors.webp"} src2={"/imatges/Giravolt/font.webp"} alt1={"Masks & Marquises colour palette: smoky green, green, charred slate, golden gradient and red"} alt2={"Masks & Marquises type scale in Vollkorn SC, from 14 to 40 pixels"}></DoubleImage>
      <hr className="my-4 border-t border-[#270400]/10" />
      <DetailSection titleh1={"The HUD UI"}></DetailSection>
      <div className="space-y-4">
        <FullImage src={"/imatges/Giravolt/components.webp"} alt={"UI kit for Masks & Marquises: buttons, number pads, panels, ornaments and logo"}></FullImage>
        <FullImage src={"/imatges/Giravolt/p1.webp"} alt={"Main menu with play, settings, tutorial, credits and exit, and a language selector"}></FullImage>
        <FullImage src={"/imatges/Giravolt/p2.webp"} alt={"Play menu with options to search for a public room, enter a room or create one"}></FullImage>
        <FullImage src={"/imatges/Giravolt/p3.webp"} alt={"Enter room screen with a number pad to type the room code"}></FullImage>
        <FullImage src={"/imatges/Giravolt/p4.webp"} alt={"Waiting room with the room code, the list of five players and the start game button"}></FullImage>
        <FullImage src={"/imatges/Giravolt/p6.webp"} alt={"List of public rooms, each with a button to get in"}></FullImage>

      </div>

      <hr className="my-4 border-t border-[#270400]/10" />
      <DetailSection titleh1={"Assets & Characters"}></DetailSection>
    <div className="space-y-4">
      <FullImage src={"/imatges/Giravolt/renders.webp"} alt={"3D models of period props, including a quill, a book, a candlestick, a chest, a bed and a carriage"}></FullImage>
      <FullImage src={"/imatges/Giravolt/avatars.webp"} alt={"3D characters of a woman and a man in period costume and masquerade masks"}></FullImage>
    </div>
      
      <hr className="my-4 border-t border-[#270400]/10" />
      <DetailSection titleh1={"Result"}></DetailSection>
      <VideoEmbed videoId={"Ysv7c4oLHxw"} title="Masks & Marquises"></VideoEmbed>
      <hr className="my-4 border-t border-[#270400]/10" />


      <RelatedProjects items={homeProjects} />
    </div>
  );
}
