import globe from "../assets/earth.svg"

export default function Header() {
    return (
        <header>
            <img src={globe} alt="Globe" />
            <h1>My travel journal</h1>
        </header>
    )
}