import marker from "../assets/location-4.svg"
export default function Entry(props) {
    return (
        <article className="Journal-Entry">
            <div className="main-image-container">
                <img className="main-image" src={props.img.src} alt={props.img.alt} />
            </div>

            <div>
                <img src={marker} alt="location_marker" className="location_marker" />
                <span>Japan</span>
                <a href={props.googleMapsLink}>View on Google Maps</a>
                <h2>{props.title}</h2>
                <p>{props.dates}</p>
                <p>{props.text}</p>
            </div>
        </article>
    )
}
