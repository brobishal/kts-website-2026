const Hero = ({ HeroData }) => {
  if (!HeroData) return null;

  const { description, date, img, imgAlt, title, category } = HeroData;

  return (
    <section className="relative w-full h-[600px] padding-xy">
      {/* Background image */}
      <img
        src={img}
        alt={imgAlt || title}
        className="absolute inset-0 object-cover object-center w-full h-full"
        loading="lazy"
        decoding="async"
        fetchpriority="high"
      />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#2b3990]/50 to-black/30" />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center h-full max-w-6xl gap-5 text-white">
        {/* Title */}
        {title && (
          <h1 className="text-4xl md:text-6xl font-bold uppercase leading-snug md:leading-[1.2]">
            {title}
          </h1>
        )}

        {/* Description */}
        {description && (
          <p className="max-w-sm text-base font-light leading-9 md:text-lg md:max-w-2xl">
            {description}
          </p>
        )}

        {/* Category */}
        {category && (
          <span className="inline-block px-4 py-1 text-sm font-light rounded-md bg-secondary">
            {category}
          </span>
        )}

        {/* Date */}
        {date && (
          <time
            dateTime={date}
            className="px-3 py-1 text-sm font-light border rounded-md w-fit border-secondary md:text-lg text-secondary"
          >
            {date}
          </time>
        )}
      </div>
    </section>
  );
};

export default Hero;
