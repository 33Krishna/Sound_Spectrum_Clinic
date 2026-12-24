import { notFound } from "next/navigation";
import { styles } from "../../catalog/data";
import { AidDetail } from "../../catalog/AidDetail";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return styles.map(({ slug }) => ({ slug }));
}
async function lookup({ params }: Props) {
  const { slug } = await params;
  return styles.find((item) => item.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const item = await lookup(props);
  return {
    title: item.name + " Hearing Aids | Sound Spectrum",
    description: item.description,
  };
}
export default async function Page(props: Props) {
  return <AidDetail item={await lookup(props)} />;
}
