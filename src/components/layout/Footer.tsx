import { profile } from "@/data/portfolio";
import BackToTop from "@/components/ui/BackToTop";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await currentYear();
  return (
    <footer data-nav-theme="dark" className="relative bg-charcoal px-5 pb-8 pt-10 text-ivory md:px-10">
      <div className="flex flex-col gap-6 border-t border-ivory/15 pt-6 md:flex-row md:items-center md:justify-between">
        <p className="label-mono text-ivory/70">
          © {year} {profile.name} — All works on display
        </p>
        <p className="label-mono text-ivory/40">{profile.location}</p>
        <BackToTop />
      </div>
    </footer>
  );
}
