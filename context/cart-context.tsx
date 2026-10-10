"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { MenuItem } from "@/data/menu-data";
import { RESTAURANT_INFO } from "@/data/restaurant-info";

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (item: MenuItem) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, delta: number) => void;
  clearCart: () => void;
  totalPrice: number;
  totalItems: number;
  orderType: "dine-in" | "takeaway" | "delivery";
  setOrderType: (type: "dine-in" | "takeaway" | "delivery") => void;
  customerName: string;
  setCustomerName: (name: string) => void;
  tableOrAddress: string;
  setTableOrAddress: (val: string) => void;
  specialNotes: string;
  setSpecialNotes: (notes: string) => void;
  sendWhatsAppOrder: () => void;
  quickWhatsAppOrderItem: (item: MenuItem) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [orderType, setOrderType] = useState<"dine-in" | "takeaway" | "delivery">("dine-in");
  const [customerName, setCustomerName] = useState("");
  const [tableOrAddress, setTableOrAddress] = useState("");
  const [specialNotes, setSpecialNotes] = useState("");

  // Load cart from localStorage if present
  useEffect(() => {
    try {
      const saved = localStorage.getItem("rasa_cart");
      if (saved) {
        const parsed = JSON.parse(saved);
        const raf = requestAnimationFrame(() => {
          setItems(parsed);
        });
        return () => cancelAnimationFrame(raf);
      }
    } catch {
      // ignore
    }
  }, []);

  // Save cart
  useEffect(() => {
    try {
      localStorage.setItem("rasa_cart", JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const addItem = (item: MenuItem) => {
    setItems((prev) => {
      const existing = prev.find((ci) => ci.item.id === item.id);
      if (existing) {
        return prev.map((ci) =>
          ci.item.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    setIsOpen(true);
  };

  const removeItem = (itemId: string) => {
    setItems((prev) => prev.filter((ci) => ci.item.id !== itemId));
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((ci) => {
          if (ci.item.id === itemId) {
            const newQty = ci.quantity + delta;
            return newQty > 0 ? { ...ci, quantity: newQty } : null;
          }
          return ci;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalPrice = items.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);
  const totalItems = items.reduce((sum, ci) => sum + ci.quantity, 0);

  const sendWhatsAppOrder = () => {
    if (items.length === 0) return;

    const typeLabel =
      orderType === "dine-in"
        ? `Dine-in ${tableOrAddress ? `(Table: ${tableOrAddress})` : ""}`
        : orderType === "takeaway"
        ? "Takeaway (Self Pickup)"
        : `Home Delivery ${tableOrAddress ? `(Address: ${tableOrAddress})` : ""}`;

    const itemsSummary = items
      .map(
        (ci) =>
          `• ${ci.quantity}x ${ci.item.name} - ₹${ci.item.price * ci.quantity}`
      )
      .join("\n");

    const message = `✨ *New Order for Rasa by Gulab, Jammu* ✨\n\n` +
      `*Customer:* ${customerName.trim() || "Guest"}\n` +
      `*Order Type:* ${typeLabel}\n\n` +
      `*Selected Items:*\n${itemsSummary}\n\n` +
      `*Estimated Total:* ₹${totalPrice}\n` +
      (specialNotes.trim() ? `*Special Request:* ${specialNotes.trim()}\n\n` : "\n") +
      `_Sent from rasabygulab.com web portal_`;

    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encoded}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const quickWhatsAppOrderItem = (item: MenuItem) => {
    const message = `Hello *Rasa by Gulab*! 👋\nI would like to order:\n\n• 1x *${item.name}* (₹${item.price})\n\nPlease let me know availability and preparation time. Thank you!`;
    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encoded}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        setIsOpen,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalPrice,
        totalItems,
        orderType,
        setOrderType,
        customerName,
        setCustomerName,
        tableOrAddress,
        setTableOrAddress,
        specialNotes,
        setSpecialNotes,
        sendWhatsAppOrder,
        quickWhatsAppOrderItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
