import { useEffect, useState } from "react"
import Suggestions from "./suggestion";

export default function SearchAutoComplete() {

    const [loading, setLoading] = useState(false);
    const [users, setUsers] = useState([]);
    const [error, setError] = useState(null);
    const [searchParam, setSearchParam] = useState('');
    const [showDropDown, setShowDropDown] = useState(false);
    const [filteredUsers, setFilteredUsers] = useState([]);

    function handleChange(event) {
        const query = event.target.value.toLowerCase();
        setSearchParam(query);
        if (query.length > 1) {
            const filteredData = users && users.length ? users.filter((item) => item.toLowerCase().startsWith(query))
                : [];
            setFilteredUsers(filteredData);
            setShowDropDown(true);
        }
        else {
            setShowDropDown(false);
        }
    }

    function handleClick(event){
        setShowDropDown(false);
        setSearchParam(event.target.innerText);
        setFilteredUsers([]);
    }

    async function fetchListOfUsers() {
        try {
            setLoading(true);
            const response = await fetch('https://dummyjson.com/users');
            const data = await response.json();

            if (data && data.users && data.users.length) {
                setUsers(data.users.map(userItem => userItem.firstName));
                setLoading(false);
                setError(null);
            }

        } catch (error) {
            setError(true);
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchListOfUsers()
    }, [])

    console.log(users);


    return <div className="search-autocomplete-container" >
        {
            loading ? <h1>Loading Data ! Please wait...</h1> : <input value={searchParam} type="text" name="search-users" placeholder="Search User here..." onChange={handleChange} />
        }
        {
            showDropDown && <Suggestions handleClick = {handleClick}  data={filteredUsers} />
        }
    </div>
}