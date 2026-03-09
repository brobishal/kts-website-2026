import Hero from "../components/common/hero-section/Hero";
import aboutHero from "../assets/images/About-us/aboutHero.jpg";
import TeamSection from "../sections/team/TeamSection";

const TeamPage = () => {
  const AboutHeroData = {
    img: aboutHero,
    title: "The Team",
    description:
      "The job market is evolving and changing quicker than ever before and so should you. At times like these, it is natural for both the job providers and job seekers to experience skill gaps.",
  };

  return (
    <>
      <Hero HeroData={AboutHeroData} />
      <TeamSection />
    </>
  );
};

export default TeamPage;
