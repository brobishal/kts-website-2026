import culture1 from "../../assets/images/culture/culture1.jpg";
import culture2 from "../../assets/images/culture/culture2.jpg";
import culture3 from "../../assets/images/culture/culture3.jpg";

const CelebratingDriversitySection = () => {
    return (
        <section className="w-full h-full px-10 py-20 bg-white bg-primary md:py-28 lg:px-20 ">
            <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-7 lg:gap-24">
                {/* Left Content */}
                <div className="flex flex-col col-span-3 gap-8">
                    <div className="flex flex-col gap-4">
                        <h2 className="text-3xl font-bold tracking-wide text-white uppercase md:text-5xl">
                            A <span className="text-secondary">World</span> of <span className="text-secondary">Cultures</span>, One Community
                        </h2>
                        <p className="text-base font-light text-justify text-white md:text-lg">
                            At KTS, we celebrate the ripch tapestry of cultures that make our college vibrant and welcoming. We take pride in fostering an inclusive environment where diversity is both celebrated and respected. Our students proudly honour their heritage through traditional attire, music, and dance, embracing cultural expression as a unifying strength that enriches our global academic community.
                        </p>
                    </div>
                </div>
                {/* Right Images Grid */}
                <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[600px] col-span-4">
                    {[
                        {
                            cols: "col-span-2",
                            url: culture1,
                            label: "Celebrating Our Diversity",
                        },
                        {
                            url: culture2,
                            label: "Vibrant Attire",
                        },
                        {
                            url: culture3,
                            label: "Dynamic Dance",
                        },

                    ].map((item, idx) => (
                        <div
                            key={idx}
                            className={`group relative rounded-lg overflow-hidden shadow-lg ${item.cols || ""}`}
                        >
                            <img
                                src={item.url}
                                alt={item.label}
                                className="object-cover object-top w-full h-full transition-transform duration-300 group-hover:scale-105"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CelebratingDriversitySection;
