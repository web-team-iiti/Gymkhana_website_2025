import ClubCategoryPage from "@/components/ClubCategoryPage";
import { getCategoryDirectory, countWord } from "@/config/directory";

// Clubs and heads come from the site_clubs / site_club_heads tables
// (db/migrations/20261221_clubs_and_office_bearers.sql).
export const revalidate = 60;

export const metadata = {
  title: "Cultural clubs - Students' Gymkhana, IIT Indore",
};

export default async function CulturalClubsPage() {
  const { clubs, clubHeads } = await getCategoryDirectory("cultural");
  const n = clubs.length;
  return (
    <ClubCategoryPage
      category="cultural"
      title="Cultural clubs"
      intro={`${countWord(n)} student-run club${n === 1 ? "" : "s"} under the Cultural Council, from music and dance to drama, fine arts and literature.`}
      councilName="Cultural Council"
      councilColor="#b33a3a"
      clubs={clubs}
      clubHeads={clubHeads}
    />
  );
}
