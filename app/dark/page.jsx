import Landing from "@/components/Landing";
import ThemeRoot from "@/components/ThemeRoot";

// Dark preview of the landing, at /dark. Not indexed by search engines.
export const metadata = { robots: { index: false, follow: false } };

export default function DarkHome() {
  return (
    <>
      <ThemeRoot theme="dark" />
      <Landing theme="dark" />
    </>
  );
}
