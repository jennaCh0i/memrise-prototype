import "./brand.css";
import { Shell } from "./kit";

export const metadata = {
  title: "Memrise · Brand guidelines",
  description: "How Memrise looks, sounds and behaves.",
};

export default function BrandLayout({ children }) {
  return <Shell>{children}</Shell>;
}
