import { notFound, permanentRedirect } from "next/navigation";
import { getService, services } from "@/lib/services";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return services.map((service) => ({ slug: service.slug }));
}

export default async function ServicePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) notFound();

  permanentRedirect(
    `/?${new URLSearchParams({ service: service.slug })}#devis`,
  );
}
