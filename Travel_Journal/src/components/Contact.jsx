

export default function Contact(props) {
    return (
        <article className="contact-card">
            <div className="image-container">
                <img src={props.img} alt="" />

            </div>
            <h3>{props.name}</h3>

            <div className="info-group">
                <img src={props.phone_icon} alt="cat" />
                <p>{props.phone}</p>
            </div>
            <div className="info-group">
                <img src={props.email_icon} alt="" />
                <p>{props.email}</p>
            </div>

        </article>
    )
}