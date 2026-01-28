import {useState} from 'react';
import Modal from './modal.jsx'

export default function ModalTest(){

    const [showModalPopUp, setShowModalPopUp] = useState(false);

    function handleModalTogglePopUp(){
        setShowModalPopUp(!showModalPopUp);
    }

    function onClose(){
        setShowModalPopUp(false);
    }

    return (
        <div>
            {!showModalPopUp ? <button  onClick={handleModalTogglePopUp} >Open Modal Button</button> : null}
            {
                showModalPopUp && <Modal body = { <div> Customized body</div>} onClose = {onClose}  />
            }
        </div>
    );
}