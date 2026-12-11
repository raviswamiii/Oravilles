import { ShoppingBag } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { cartPageContent, stayUnits } from "@/app/data/cartData";
import { plural } from "@/app/lib/cart";

/** Page title ("Your Cart.") with the number of selected stays. Stateless. */
export default function CartIntro({ stayCount }: { stayCount: number }) {
  return (
    <section className="pt-12 pb-10 lg:pt-16 lg:pb-14">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <h1
            className={`${cormorant.className} text-6xl font-medium leading-none sm:text-7xl lg:text-8xl`}
          >
            {cartPageContent.intro.title}
            <span className="text-[var(--primary)]">.</span>
          </h1>
        </div>

        <div className="flex items-center gap-3 text-xs text-[var(--muted)]">
          <ShoppingBag
            size={17}
            className="text-[var(--primary)]"
            strokeWidth={1.4}
          />
          {plural(stayCount, stayUnits.selectedStay)}
        </div>
      </div>
    </section>
  );
}
