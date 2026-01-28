import data from './data.js'
import { useState } from 'react';
import './styles.css';

export default function Accordion() {
    const [selected, setSelected] = useState(null);
    const [enable, setEnable] = useState(false);
    const [multiple, setMultiple] = useState([]);

    function handleSingleSelection(getCurrentId){
        setSelected(getCurrentId === selected ? null : getCurrentId);
    }

    function handleMultiSelection(getCurrentId){
        let cpyMultiple = [...multiple];

        const index = cpyMultiple.indexOf(getCurrentId);

        if(index === -1) cpyMultiple.push(getCurrentId);
        else cpyMultiple.splice(index, 1);

        setMultiple(cpyMultiple);
    }

    return (
        <div className="wrapper">
            <button onClick={() => {setEnable(!enable); setSelected(null)} }>Enable Multi Select</button>
            <div className="accordion">
                {
                    data && data.length > 0 ?
                        data.map((dataItem) => <div className="item">
                            <div onClick = {enable ? () => handleMultiSelection(dataItem.id) :  () => handleSingleSelection(dataItem.id)} className="title">
                                <h3>{dataItem.question}</h3>
                                <span>+</span>
                            </div>
                            {
                                selected === dataItem.id || multiple.indexOf(dataItem.id) !== -1 ? <div className="content">{dataItem.answer}</div> : null
                            }
                        </div>)
                        : <div>No Data Found</div>
                }
            </div>
        </div>
    );
}