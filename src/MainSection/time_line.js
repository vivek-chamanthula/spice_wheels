import TimelineIcon from "./time_line_icon";
function Timeline({ activeIndex, setActiveIndex }) {
  const icons = [0, 1, 2, 3];

  return (
    <div className="timeline-container">
      <div className="timeline-track" style={{ transform: `translateX(-${activeIndex * 140}px)` }}>
        {icons.map((i) => (
          <TimelineIcon
            key={i}
            index={i}
            activeIndex={activeIndex}
            onClick={setActiveIndex}
          />
        ))}
      </div>
    </div>
  );
}

export default Timeline;
