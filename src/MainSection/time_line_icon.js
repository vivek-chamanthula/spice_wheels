import icon1 from "../Icons/about_us_icon.png";
import icon2 from "../Icons/contact_us_icon.webp";
import icon3 from "../Icons/menu_icon.webp";
import icon4 from "../Icons/find_us.png";

function TimelineIcon({ index, activeIndex, onClick }) {
  const icons = {
    0: icon1,
    1: icon2,
    2: icon3,
    3: icon4,
  };

  const currentIcon = icons[index] || icon1; // default icon

  return (
    <div
      className={`timeline-icon ${index === activeIndex ? "active" : ""} 
              ${index < activeIndex ? "hide-icon" : ""}`}
      onClick={() => onClick(index)}
    >
      <img
        src={currentIcon}
        alt="timeline icon"
        className="timeline-icon-img"
      />
    </div>
  );
}

export default TimelineIcon;
