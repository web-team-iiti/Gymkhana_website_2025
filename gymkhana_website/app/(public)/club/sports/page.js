import ClubCategoryPage from "@/components/ClubCategoryPage";
import { getCategoryDirectory, countWord } from "@/config/directory";

// Clubs and heads come from the site_clubs / site_club_heads tables
// (db/migrations/20261221_clubs_and_office_bearers.sql).
export const revalidate = 60;

export const metadata = {
  title: "Sports clubs - Students' Gymkhana, IIT Indore",
};

export default async function SportsClubsPage() {
  const { clubs, clubHeads } = await getCategoryDirectory("sports");
  const n = clubs.length;
  return (
    <ClubCategoryPage
      category="sports"
      title="Sports clubs"
      intro={`${countWord(n)} student-run club${n === 1 ? "" : "s"} under the Sports Council, from athletics and aquatics to cricket, football and chess.`}
      councilName="Sports Council"
      councilColor="#1e6fb8"
      clubs={clubs}
      clubHeads={clubHeads}
    />
  );
}
