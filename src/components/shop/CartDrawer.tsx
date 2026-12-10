import type { CSSProperties } from "react";
import { Toast } from "../ui/Toast.tsx";
import { useCart } from "../../hooks/useCart.ts";
import { lineKey } from "../../lib/cart.ts";
import { FREE_DELIVERY, inr, plural } from "../../lib/format.ts";
import { closeCart, ui } from "../../lib/ui.ts";
import { Icon } from "../ui/Icon.tsx";
import { Sheet } from "../ui/Sheet.tsx";
import { CartRow } from "./CartRow.tsx";
import "./cart.css";

function FreeDelivery({ subtotal }: { subtotal: number }) {
  const left = FREE_DELIVERY - subtotal;
  return (
    <div className="free">
      <p>
        {left > 0
          ? `${inr(left)} away from free delivery`
          : "Delivery is free on this order"}
      </p>
      <i
        style={
          { "--k": Math.min(1, subtotal / FREE_DELIVERY) } as CSSProperties
        }
        aria-hidden="true"
      />
    </div>
  );
}

export function CartDrawer() {
  const open = ui.useStore((s) => s.cartOpen);
  const { lines, count, subtotal } = useCart();

  return (
    <Sheet
      open={open}
      onClose={closeCart}
      label="Shopping cart"
      className="cart"
    >
      <Toast inside />
      <header className="cart-head">
        <h2 className="display">Your cart</h2>
        <p className="muted">{count > 0 && plural(count, "piece")}</p>
        <button
          type="button"
          className="icon-btn"
          onClick={closeCart}
          aria-label="Close cart"
        >
          <Icon name="close" />
        </button>
      </header>

      {lines.length ? (
        <>
          <FreeDelivery subtotal={subtotal} />
          <ul className="cart-lines">
            {lines.map(({ line, product }) => (
              <CartRow
                key={lineKey(line)}
                line={line}
                product={product}
                onLeave={closeCart}
              />
            ))}
          </ul>
          <footer className="cart-foot">
            <p>
              <span>Subtotal</span>
              <strong className="num">{inr(subtotal)}</strong>
            </p>
            <p className="muted">
              Delivery and taxes are worked out at checkout.
            </p>
            <button type="button" className="btn" onClick={closeCart}>
              Continue shopping
              <Icon name="right" className="icon-arrow" />
            </button>
          </footer>
        </>
      ) : (
        <div className="cart-empty">
          <p className="display">Nothing here yet</p>
          <p className="muted">
            Pieces you add will wait for you here, even if you close the page.
          </p>
          <button type="button" className="btn" onClick={closeCart}>
            Browse the wardrobe
          </button>
        </div>
      )}
    </Sheet>
  );
}
