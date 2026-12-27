import { Link } from "react-router-dom";
import boxTear from "../../assets/images/horror-box/box-tear.webp";
import boxMobile from "../../assets/images/horror-box/box-mobile.webp";

const title = "font-['lemon-milk'] leading-none font-medium text-white uppercase italic";
const subtitle = "text-secondary font-['lemon-milk'] leading-[1.1] font-light uppercase";
// Square outline label that inverts (white fill, black text) when the label
// itself is hovered or the banner has keyboard focus.
const button =
    "inline-block border border-white px-[1.2em] py-[0.55em] font-['lemon-milk'] leading-none font-light tracking-[0.2em] text-white uppercase transition-colors duration-200 group-focus-visible:bg-white group-focus-visible:text-black hover:bg-white hover:text-black";

// Home page teaser for the Horror Box page. Two graphics:
// - Phones (below md): a square photo, wall to wall, transparent above and
//   below it. Title, subtitle and button sit over the photo's top left.
//   Full colour, since phones have no hover.
// - md and up: the wide torn-paper photo, with the text over its dark left
//   side. Grayscale until hover/focus, then full colour.
// Text sizes are in cqw (container width) so they keep their place on the
// artwork at any width.
export default function HorrorBox() {
    return (
        <section id="horror-box" className="w-full py-6 md:m-auto md:w-11/12 md:py-10 xl:w-4/5">
            <Link to="/horror-box" className="group [container-type:inline-size] relative block w-full" aria-label="The Horror Box">
                <div className="relative -my-[11cqw] md:my-0">
                    <picture>
                        <source media="(max-width: 767px)" srcSet={boxMobile} width="1200" height="1200" />
                        <img
                            src={boxTear}
                            width="2560"
                            height="900"
                            draggable="false"
                            loading="lazy"
                            className="block h-auto w-full transition-[filter] duration-500 select-none md:grayscale md:group-hover:grayscale-0 md:group-focus-visible:grayscale-0"
                            alt=""
                            aria-hidden="true"
                        />
                    </picture>

                    {/* Phones: everything over the photo, below its top paper tear
                        (which reaches down to ~26.5% of the square). A soft dark glow
                        sits behind the text only, clear of the tear, so the white
                        type reads over the light wall. */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-[28%] left-0 h-[30%] w-[85%] bg-[radial-gradient(ellipse_at_30%_50%,rgba(0,0,0,0.6),transparent_70%)] md:hidden"
                    />
                    <div className="absolute top-[30%] left-[4%] md:hidden">
                        <h2 className={`${title} text-[8cqw] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]`}>The Horror Box</h2>
                        <p className={`${subtitle} mt-[1.6cqw] text-[3.4cqw] drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]`}>
                            A Foley instrument made by hand
                            <br /> to add tension and disarray
                        </p>
                        <span className={`${button} mt-[3.5cqw] bg-black/45 text-[max(0.65rem,2.8cqw)] backdrop-blur-[2px]`}>Play the box</span>
                    </div>

                    {/* md and up: text over the torn photo's dark left side. */}
                    <div className="absolute top-[33%] left-[9%] hidden md:block">
                        <h2 className={`${title} text-[3.3cqw]`}>The Horror Box</h2>
                        <p className={`${subtitle} mt-[1.1cqw] text-[1.55cqw]`}>
                            A Foley instrument made by hand
                            <br /> to add tension and disarray
                        </p>
                        <span className={`${button} mt-[2cqw] text-[max(0.7rem,1cqw)]`}>Play the box</span>
                    </div>
                </div>
            </Link>
        </section>
    );
}
