import GalleryView from "@/components/GalleryView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Galeria",
  description:
    "Fotos do ambiente, dos pratos e do forno a lenha da Pizzaria Olivetto, no centro do Rio de Janeiro.",
  path: "/gallery",
});

export default function GalleryPage() {
  return <GalleryView />;
}
