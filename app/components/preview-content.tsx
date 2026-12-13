import Image from "next/image";
import home from "../../public/images/screens/01-Home.png";
import collection from "../../public/images/screens/02-Collection.png";
import search from "../../public/images/screens/03-Search.png";
import brandScreens from "../../public/images/screens/04-Brands.png";
import product from "../../public/images/screens/05-Product.png";
import favourites from "../../public/images/screens/06-Favourites.png";
import cart from "../../public/images/screens/07-Cart.png";
import payment from "../../public/images/screens/08-Payment.png";

const screens = [
  { title: "Home", image: home, alt: "Home screen with curated watches" },
  { title: "Collection", image: collection, alt: "Watch collection with filter and sort options" },
  { title: "Search", image: search, alt: "Recent searches, popular searches, and suggested brands" },
  { title: "Shop by brand", image: brandScreens, alt: "Watch brands displayed in a grid" },
  { title: "Watch details", image: product, alt: "Details for a black and gold skeleton watch" },
  { title: "Favourites", image: favourites, alt: "Two saved watches with add to cart options" },
  { title: "Cart", image: cart, alt: "Shopping cart with two watches and delivery information" },
  { title: "Payment", image: payment, alt: "Payment methods including cash on delivery and instalments" },
];

export const appPreviews = screens.map(({ title, image, alt }) => ({
  title,
  content: (
    <Image
      className="app-preview-image"
      src={image}
      alt={alt}
      width={318}
      height={650}
      sizes="(max-width: 640px) 205px, (max-width: 953px) 32vw, 305px"
    />
  ),
}));

export const brands = [
  "Seiko", "Tissot", "Longines", "Cartier", "Omega", "TAG Heuer", "Breitling", "Fossil",
].map((title) => ({
  title,
  content: <span className={`brand-wordmark brand-${title.toLowerCase().replaceAll(" ", "-")}`}>{title}</span>,
}));
