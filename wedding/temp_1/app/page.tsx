import WeddingExperience from "@/components/WeddingExperience";
import type { Language } from "@/lib/invitation-copy";

type SearchParamValue = string | string[] | undefined;

interface HomePageProps {
  searchParams: Promise<{
    guest?: SearchParamValue;
    skip?: SearchParamValue;
    lang?: SearchParamValue;
  }>;
}

function getSingleParam(value: SearchParamValue): string | undefined {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value[0];
  return undefined;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const initialGuest = getSingleParam(params.guest)?.trim() || null;
  const skipParam = getSingleParam(params.skip);
  const initialStage =
    skipParam === "1" || skipParam === "true" ? "invitation" : "opening";
  const initialLang: Language =
    getSingleParam(params.lang) === "am" ? "am" : "en";

  return (
    <WeddingExperience
      initialGuestName={initialGuest}
      initialStage={initialStage}
      initialLang={initialLang}
    />
  );
}
