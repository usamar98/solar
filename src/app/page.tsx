import { SolarLanding } from "@/components/solar-landing";

type HomeProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const quoteSubmitted = Boolean(params?.name || params?.phone);

  return <SolarLanding quoteSubmitted={quoteSubmitted} />;
}
