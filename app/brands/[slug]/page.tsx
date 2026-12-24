import { notFound } from "next/navigation";
import { makers } from "../../catalog/data";
import { BrandDetail } from "../../catalog/BrandDetail";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return makers.map(({ slug }) => ({ slug }));
}
async function lookup({ params }: Props) {
  const { slug } = await params;
  return makers.find((item) => item.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const item = await lookup(props);
  return {
    title: item.name + " Hearing Aids | Sound Spectrum",
    description: item.description,
  };
}
export default async function Page(props: Props) {
  return <BrandDetail item={await lookup(props)} />;
}
