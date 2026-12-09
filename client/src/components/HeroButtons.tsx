import Link from "next/link";
import Button from "./ui/Button";

export function HeroButton() {
  return (
    <div className="flex justify-center items-center gap-2.5 mt-12.5 md:mt-15">
      <Button>
        <Link href="/contact">Book demo</Link>
      </Button>
      <Button variant="secondary">
        <Link href="/cases">Case studies</Link>
      </Button>
    </div>
  );
}
