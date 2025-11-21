import TabContent from "./content";
import TabImage from "./images";
function BigTabsSection({ activeIndex }) {
  return (
    <div className="total-tabs-section">
      <div></div>
      <div className="vertical-line"></div>
      <div className="tabs-right">
        <TabContent activeIndex={activeIndex} />
        <TabImage activeIndex={activeIndex} />
      </div>
    </div>
  );
}

export default BigTabsSection;
