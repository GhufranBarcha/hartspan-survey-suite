import { notFound } from "next/navigation";

import { SurveyForm } from "@/components/survey/SurveyForm";
import { getSurveyBySlug } from "@/lib/surveys";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function SurveyPage({ params }: PageProps) {
  const { slug } = await params;
  const survey = getSurveyBySlug(slug);

  if (!survey) {
    notFound();
  }

  return <SurveyForm survey={survey} />;
}
