import './Heading.css'

function Heading(props) {
    return (
        <>
            <div className="heading">
                <h2>{props.about}</h2>
            </div>
        </>
    )
}

export default Heading;