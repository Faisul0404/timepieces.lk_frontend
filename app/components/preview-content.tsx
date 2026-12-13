import {
  BatteryFull, ChevronLeft, Heart, House, Search, ShoppingBag, UserRound, Wifi,
} from "lucide-react";
import type { ReactNode } from "react";

const watches = [
  { name: "Classic Chronograph", image: "black", price: "24,950" },
  { name: "Blue Dial Automatic", image: "blue", price: "36,500" },
  { name: "Leather Dress Watch", image: "leather", price: "18,950" },
  { name: "Black Sports Watch", image: "sport", price: "21,500" },
];

function WatchPhoto({ image }: { image: string }) {
  return <div className={`watch-photo watch-photo-${image}`} aria-hidden="true" />;
}

function WatchGrid({ items = watches }: { items?: typeof watches }) {
  return (
    <ul className="watch-grid">
      {items.map(({ name, image, price }) => (
        <li key={name}>
          <WatchPhoto image={image} />
          <span>{name}</span>
          <strong>Rs. {price}</strong>
        </li>
      ))}
    </ul>
  );
}

function Phone({ title, home, children }: { title: string; home?: boolean; children: ReactNode }) {
  return (
    <div className="phone">
      <div className="phone-screen">
        <div className="phone-status" aria-hidden="true">
          <span>9:41</span>
          <span><Wifi /><BatteryFull /></span>
        </div>
        <div className="phone-header">
          {home ? <span className="phone-wordmark">TimePieces<span>.lk</span></span> : (
            <span><ChevronLeft />{title}</span>
          )}
          <ShoppingBag aria-hidden="true" />
        </div>
        <div className="phone-content">{children}</div>
        <div className="phone-tabs" aria-hidden="true">
          <span><House />Home</span>
          <span><Search />Browse</span>
          <span><Heart />Saved</span>
          <span><UserRound />Account</span>
        </div>
      </div>
    </div>
  );
}

const paymentMethods = [
  "Cash on delivery",
  "Credit or debit card",
  "Bank transfer",
  "KOKO instalments",
  "Payzy instalments",
];

export const appPreviews = [
  {
    title: "Home",
    content: (
      <Phone title="Home" home>
        <div className="phone-field"><Search /> Search watches</div>
        <div className="phone-feature">
          <WatchPhoto image="blue" />
          <strong>Find your next watch</strong>
        </div>
        <h3>New arrivals</h3>
        <WatchGrid />
      </Phone>
    ),
  },
  {
    title: "Watch details",
    content: (
      <Phone title="Watch details">
        <WatchPhoto image="black" />
        <h3>{watches[0].name}</h3>
        <strong>Rs. {watches[0].price}</strong>
        <p>Stainless steel bracelet · Black dial</p>
        <div className="phone-action">Add to bag</div>
      </Phone>
    ),
  },
  {
    title: "Saved watches",
    content: <Phone title="Saved watches"><WatchGrid items={watches.slice(1, 3)} /></Phone>,
  },
  {
    title: "Shopping bag",
    content: (
      <Phone title="Shopping bag">
        <div className="phone-summary">
          <WatchPhoto image="blue" />
          <span>{watches[1].name}<strong>Rs. {watches[1].price}</strong></span>
        </div>
        <p>Subtotal <strong>Rs. {watches[1].price}</strong></p>
        <div className="phone-action">Checkout</div>
      </Phone>
    ),
  },
  {
    title: "Delivery",
    content: (
      <Phone title="Delivery">
        <h3>Delivery address</h3>
        <div className="phone-options">
          {["Full name", "Phone number", "Street address", "City"].map((field) => (
            <div className="phone-field" key={field}>{field}</div>
          ))}
        </div>
        <div className="phone-action">Continue to payment</div>
      </Phone>
    ),
  },
  {
    title: "Order review",
    content: (
      <Phone title="Order review">
        <div className="phone-summary">
          <WatchPhoto image="blue" />
          <span>{watches[1].name}<strong>Rs. {watches[1].price}</strong></span>
        </div>
        <h3>Payment method</h3>
        <div className="phone-field">Cash on delivery</div>
        <div className="phone-action">Place order</div>
      </Phone>
    ),
  },
  {
    title: "Payment",
    content: (
      <Phone title="Payment">
        <h3>Choose a payment method</h3>
        <ul className="phone-options">
          {paymentMethods.map((method) => <li key={method}>{method}<span /></li>)}
        </ul>
        <div className="phone-action">Review order</div>
      </Phone>
    ),
  },
  {
    title: "Browse watches",
    content: (
      <Phone title="Browse watches">
        <div className="phone-field"><Search /> Search watches</div>
        <div className="phone-filters"><span>All watches</span><span>Automatic</span><span>Sport</span></div>
        <WatchGrid />
      </Phone>
    ),
  },
];

export const brands = [
  "Seiko", "Tissot", "Longines", "Cartier", "Omega", "TAG Heuer", "Breitling", "Fossil",
].map((title) => ({
  title,
  content: <span className={`brand-wordmark brand-${title.toLowerCase().replaceAll(" ", "-")}`}>{title}</span>,
}));
