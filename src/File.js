import "./App.css";
import "./styles.css";
import { useState } from "react";
import Welcome_Content from "./HeadSection/welcome_content";
import Title from "./HeadSection/web_title";
import Logo from "./HeadSection/web_logo";
import BigTabsSection from "./MainSubSection/total_tab_section";
import Timeline from "./MainSection/time_line";
import Connect from "./FooterSection/web_buttons";


function File() {
const [activeIndex, setActiveIndex] = useState(0);
  return (
    <div className="File">
      <header className="File-header">
        <div className="File-logo">
          <Logo />
        </div>
        <div className="File-welcome">
          <Welcome_Content />
        </div>
        <div className="File-button">
          <Title />
        </div>
      </header>
      <div className="File-main">   
        <div><BigTabsSection activeIndex={activeIndex} /></div>
        <hr className="File-horigental"></hr>
        <div><Timeline activeIndex={activeIndex} setActiveIndex={setActiveIndex} /></div>
      </div>
      <div className="File-footer">
        <div><Connect /></div>
      </div>
    </div>
  );
}

export default File;
