import { useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../constants/projectsData";
import { PROJECT_CATEGORIES } from "../constants/projectCategories";
import ProjectHeader from "../components/projectHeader";
import Barcimed from "../components/DetailExplanations/barcimed";
import Trescat from "../components/DetailExplanations/3cat";
import BookEcho from "../components/DetailExplanations/bookecho";
import NN from "../components/DetailExplanations/nn";
import Giravolt from "../components/DetailExplanations/giravolt";
import KitchenHunt from "../components/DetailExplanations/kitchenhunt";
import Farmacia from "../components/DetailExplanations/farmacia";
import StrangerThings from "../components/DetailExplanations/strangerthings";
import Chernobyl from "../components/DetailExplanations/chernobyl";

const detailComponents = {
  "3cat.js": Trescat,
  "barcimed.js": Barcimed,
  "bookecho.js": BookEcho,
  "nn.js": NN,
  "giravolt.js": Giravolt,
  "kitchenhunt.js": KitchenHunt,
  "farmacia.js": Farmacia,
  "strangerthings.js": StrangerThings,
  "chernobyl.js": Chernobyl,

};

export default function Details() {
  const coverRef = useRef(null);
  const navigate = useNavigate();
  const { id } = useParams();
  const numericId = Number(id);

  const project = projects.find((p) => p.id === numericId);
  const DetailContent = detailComponents[project?.contenido];
  const categoryLabel =
    Object.values(PROJECT_CATEGORIES).find((c) => c.key === project?.category)
      ?.label ?? project?.category;

  useEffect(() => {
    if (!project) return undefined;

    gsap.registerPlugin(ScrollTrigger);

    // The slight zoom hides the soft edges the blur leaves
    const tween = gsap.fromTo(
      coverRef.current,
      { filter: "blur(0px)", scale: 1 },
      {
        filter: "blur(10px)",
        scale: 1.05,
        ease: "none",
        scrollTrigger: {
          start: 0,
          end: () => coverRef.current?.offsetHeight ?? 0,
          scrub: true,
          invalidateOnRefresh: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [project]);

  if (!project) {
    return (
      <div className="pt-24 text-center text-[#270400]">
        Project not found.
      </div>
    );
  }

  return (
    <div className="text-[#270400]">
      {/* Cover: full width and pinned, the content slides over it on scroll */}
      <div className="sticky top-0 z-0 bg-white">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="absolute bottom-3 left-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-[#270400] shadow-sm backdrop-blur transition hover:bg-white lg:bottom-auto lg:left-8 lg:top-24 lg:h-12 lg:w-12"
        >
          <ArrowLeftIcon className="h-5 w-5" />
        </button>
        <div className="overflow-hidden">
          <div ref={coverRef} className="relative pt-20 lg:pt-0">
            {/* Below lg, the top 6% of the image is mirrored and stretched so the
                cover's background continues behind the menu */}
            <div aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-[82px] overflow-hidden lg:hidden">
              <img
                src={project.imageSrc}
                alt=""
                className="absolute left-1/2 top-[calc(100%+6px)] h-[1333px] w-[133.34%] max-w-none origin-top -translate-x-1/2 -scale-y-100 sm:w-full"
              />
            </div>
            <img
              src={project.imageSrc}
              alt={project.imageAlt}
              className="relative aspect-[4/3] w-full object-cover sm:aspect-video lg:max-h-[88vh]"
            />
          </div>
        </div>
        {/* Keeps the menu readable on dark covers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/60 to-transparent"
        />
      </div>

      <div className="relative z-10 bg-white">
      <ProjectHeader
        categoryKey={project.category}
        categoryLabel={categoryLabel}
        title={project.name}
        timeline={project.timeline}
        client={project.client}
        keyActivities={project.KeyActivities}
      />
      <hr className="my-4 border-t border-[#270400]/10" />
      {DetailContent ? <DetailContent /> : null}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="mt-6 text-lg">{project.description}</p>
      </div>
      </div>
    </div>
  );
}
