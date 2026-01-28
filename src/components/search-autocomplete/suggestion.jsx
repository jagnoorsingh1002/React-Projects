import './style.css';

export default function Suggestions({ data, handleClick }) {



    return <ul className="dropdown" >
        {
            data && data.length ? data.map((item, index) => <li onClick={handleClick} key={index} className="dropdown-item"> {item} </li>)
                : null
        }
    </ul>
}