function TabImage({ activeIndex }) {
  const images = [
    "/images/about_us.png",
    "/images/contact_us.png",
    "/images/menu.png",
    "/images/find_us.jpg",
  ];

  return (
    <div key={activeIndex} className="tab-image animate-slide">
      <img src={images[activeIndex]} alt="tab" />
    </div>
  );
}
export default TabImage;
