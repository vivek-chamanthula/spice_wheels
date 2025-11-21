function TabContent({ activeIndex }) {
  const content = [
    {
      title: "ABOUT US",
      description:
        "Spice Wheels is passionate about delivering bold, flavorful street food. Our journey began with a simple idea: to serve authentic, spicy dishes on the move.Our focus is on quality and creativity to deliver joyful, memorable food moments..",
    },
    {
      title: "CONTACT US",
      description:
        "Phone: +91 98765 43210 | Email: info@spicewheels.com Visit us or send a message: We are always ready to connect and cater to your needs! Whether you have questions, bookings, or want to collaborate — reach out, and let’s make it happen.",
    },
    {
      title: "MENU",
      description:
        "Spicy Wraps • Loaded Snacks • Signature Desserts & Drinks — crafted for bold flavor lovers.Wraps & Rolls • Crunchy Snacks • Special Desserts & Beverages — made fresh to satisfy every craving.• Appetizers • Premium Desserts & Drinks — a perfect mix of taste, freshness, and indulgence.",
    },
    {
      title: "FIND US / SCHEDULE",
      description:
        "Follow our moving feast! Check our schedule regularly to find Spice Wheels at your favorite locations or event venues. Stay updated with our real-time schedule and never miss a taste-burst on wheels. Experience flavorful moments wherever we roll!",
    },
  ];

  return (
    <div key={activeIndex} className="tab-content animate-slide">
      <h2 className="tab-heading">{content[activeIndex].title}</h2>
      <p className="tab-description">{content[activeIndex].description}</p>
    </div>
  );
}

export default TabContent;
