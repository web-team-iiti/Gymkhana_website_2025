import ClubCategoryPage from "@/components/ClubCategoryPage";
import { getCategoryDirectory, countWord } from "@/config/directory";

// Clubs and heads come from the site_clubs / site_club_heads tables
// (db/migrations/20261221_clubs_and_office_bearers.sql).
export const revalidate = 60;

export const metadata = {
  title: "Technical clubs - Students' Gymkhana, IIT Indore",
};

export default async function TechnicalClubsPage() {
  const { clubs, clubHeads } = await getCategoryDirectory("technical");
  const n = clubs.length;
  return (
    <ClubCategoryPage
      category="technical"
      title="Technical clubs"
      intro={`${countWord(n)} student-run club${n === 1 ? "" : "s"} under the Science and Technology Council, from robotics and programming to astronomy and quantum computing.`}
      councilName="Science and Technology Council"
      councilColor="#1f7a4d"
      clubs={clubs}
      clubHeads={clubHeads}
    />
  );
}
