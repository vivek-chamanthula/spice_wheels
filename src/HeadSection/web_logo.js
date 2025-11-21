  import "../styles.css";
  function Logo(){
    return(
      <div >
        <button className="logo" onClick={() => window.location.reload()}><img src="/images/web_logo.png" className="Web_logo" alt=" web site logo" /></button>
      </div>
    );
}
export default Logo;