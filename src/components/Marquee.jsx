import "../styles/Marquee.css";

export default function Marquee() {
    return (
        <>
        <div className="marquee-container">   
            <div className="marquee-content">

                {/* First Copy */}
                <span>A4RSH</span>
                <span>NEW TRACK OUT NOW</span>
                <span>LIVE SET COMING SOON</span>
                <span>FOLLOW ON INSTAGRAM</span>
                <span>FOLLOW ON SPOTIFY</span>

                  {/* Second Copy (Duplicate) */}
                <span>A4RSH</span>
                <span>NEW TRACK OUT NOW</span>
                <span>LIVE SET COMING SOON</span>
                <span>FOLLOW ON INSTAGRAM</span>
                <span>FOLLOW ON SPOTIFY</span>

            </div>
        </div> 
        

        </>
    )
}