import { cormorant } from "@/app/lib/fonts";
import { wishlistPageContent } from "@/app/data/wishlistData";
import SavedStaysCount from "@/app/wishlist/_components/SavedStaysCount";

/** Page title (the page's h1) and the saved-stays count island. Server. */
export default function WishlistHero() {
  return (
    <section className="mx-auto w-full max-w-[1500px] pt-10 lg:pt-15">
      <div className="flex flex-col items-center text-center">
        <h1
          className={`${cormorant.className} font-bold lg:font-semibold text-[clamp(3rem,10vw,5.5rem)] leading-none`}
        >
          {wishlistPageContent.hero.heading}
        </h1>

        <SavedStaysCount />
      </div>
    </section>
  );
}
