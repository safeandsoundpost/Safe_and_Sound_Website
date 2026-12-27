import { Link } from "react-router-dom";
import boxTear from "../../assets/images/horror-box/box-tear.webp";

// Home page teaser for the Horror Box page: the torn-paper photo with the
// title set over its dark left side. The image is transparent around the tear,
// so it sits straight on the page background. The text scales with the image
// (cqw units) so it keeps its place on the artwork at every width. Below md it
// is sized up and centred vertically so it stays readable on a phone.
export default function HorrorBox() {
    return (
        <section id="horror-box" className="m-auto w-11/12 py-6 md:py-10 lg:w-11/12 xl:w-4/5">
            <Link to="/horror-box" className="group [container-type:inline-size] relative block w-full" aria-label="The Horror Box">
                <img
                    src={boxTear}
                    width="2560"
                    height="900"
                    draggable="false"
                    loading="lazy"
                    className="block h-auto w-full grayscale transition-[filter] duration-500 select-none group-hover:grayscale-0 group-focus-visible:grayscale-0"
                    alt=""
                    aria-hidden="true"
                />

                <div className="absolute top-1/2 left-[5%] -translate-y-1/2 md:top-[33%] md:left-[9%] md:translate-y-0">
                    <h2 className="font-['lemon-milk'] text-[7cqw] leading-none font-medium text-white uppercase italic drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] md:text-[3.3cqw] md:drop-shadow-none">
                        The Horror Box
                    </h2>
                    <p className="text-secondary mt-[1.6cqw] font-['lemon-milk'] text-[3.1cqw] leading-[1.1] font-light uppercase drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)] md:mt-[1.1cqw] md:text-[1.55cqw] md:drop-shadow-none">
                        A Foley instrument made by hand
                        <br /> to add tension and disarray
                    </p>
                    {/* Square outline label that inverts (white fill, black text)
                        when the label itself is hovered. The photo is grayscale until
                        hover/focus, then full colour (phones have no hover, so it
                        stays grayscale there). */}
                    <span className="mt-[3cqw] inline-block border border-white bg-black/30 px-[1.2em] py-[0.55em] font-['lemon-milk'] text-[max(0.55rem,2.3cqw)] leading-none font-light tracking-[0.2em] text-white uppercase transition-colors duration-200 group-focus-visible:bg-white group-focus-visible:text-black hover:bg-white hover:text-black md:mt-[2cqw] md:bg-transparent md:text-[max(0.7rem,1cqw)]">
                        Play the box
                    </span>
                </div>
            </Link>
        </section>
    );
}
