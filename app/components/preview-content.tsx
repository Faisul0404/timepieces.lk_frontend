import Image from "next/image";
import home from "../../public/images/screens/01-Home.png";
import collection from "../../public/images/screens/02-Collection.png";
import search from "../../public/images/screens/03-Search.png";
import brandScreens from "../../public/images/screens/04-Brands.png";
import product from "../../public/images/screens/05-Product.png";
import favourites from "../../public/images/screens/06-Favourites.png";
import cart from "../../public/images/screens/07-Cart.png";
import payment from "../../public/images/screens/08-Payment.png";
import citizen from "../../public/images/brand logos/citizen-logo.png";
import fossil from "../../public/images/brand logos/fossil-logo.png";
import naviforce from "../../public/images/brand logos/naviforce-logo.png";
import omega from "../../public/images/brand logos/omega-logo.png";
import paganiDesign from "../../public/images/brand logos/pagani-design.png";
import poedagar from "../../public/images/brand logos/poedagar.png";
import rolex from "../../public/images/brand logos/rolex-logo.png";
import tissot from "../../public/images/brand logos/tissot-logo.png";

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
  { title: "Citizen", image: citizen },
  { title: "Fossil", image: fossil },
  { title: "Naviforce", image: naviforce },
  { title: "Omega", image: omega },
  { title: "Pagani Design", image: paganiDesign },
  { title: "Poedagar", image: poedagar },
  { title: "Rolex", image: rolex },
  { title: "Tissot", image: tissot },
].map(({ title, image }) => ({
  title,
  content: <Image className="brand-logo" src={image} alt={title} sizes="(max-width: 640px) 210px, 246px" />,
}));
