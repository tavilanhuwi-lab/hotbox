import { Deck } from "@/components/deck";
import {
  CoverSlide,
  MarketSlide,
  ProblemSlide,
  SolutionSlide,
  ChannelSlide,
  EconomicsSlide,
  CompetitionSlide,
  RoadmapSlide,
  SwotSlide,
  TeamSlide,
  RiskSlide,
  AskSlide,
} from "@/components/slides";

const meta = [
  { id: "cover", label: "Cover" },
  { id: "market", label: "Why this market" },
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "channels", label: "Channel strategy" },
  { id: "economics", label: "Unit economics" },
  { id: "competition", label: "Competition" },
  { id: "roadmap", label: "Roadmap" },
  { id: "swot", label: "SWOT" },
  { id: "team", label: "Team" },
  { id: "risks", label: "Risks" },
  { id: "ask", label: "The ask" },
];

export default function Home() {
  return (
    <Deck meta={meta}>
      <CoverSlide />
      <MarketSlide />
      <ProblemSlide />
      <SolutionSlide />
      <ChannelSlide />
      <EconomicsSlide />
      <CompetitionSlide />
      <RoadmapSlide />
      <SwotSlide />
      <TeamSlide />
      <RiskSlide />
      <AskSlide />
    </Deck>
  );
}
