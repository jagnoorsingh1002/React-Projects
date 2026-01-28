import MenuList from './menu-list';
import './styles.css';
import {useState} from 'react';

import {FaMinus, FaPlus} from 'react-icons/fa'

export default function MenuItem({item}){
    const [displayCurrentChildren, setDisplayCurrentChildren] = useState({});

    function handleToggle(getCurrentLabel){
        setDisplayCurrentChildren({...displayCurrentChildren, [getCurrentLabel] : !displayCurrentChildren[getCurrentLabel]});
    }
    return (
        <li className="menu-item-container">

            <div>
                <p>{item.label}</p>
                {item && item.children && item.children.length ? <span onClick={() => handleToggle(item.label)} >
                    {
                        displayCurrentChildren[item.label] ? <FaMinus/> : <FaPlus/> 
                    }
                </span> : null}
            </div>
            {
                item && item.children && item.children.length > 0 && displayCurrentChildren[item.label] ?
                <MenuList list = {item.children} />
                : null
            }
        </li>
    );
}