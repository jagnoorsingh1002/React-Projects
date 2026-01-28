import { useState } from "react";
import { useEffect } from "react";
import './styles.css';

import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";

export default function ImageSlider({ url, limit = 5, page = 1 }) {
    const [images, setImages] = useState([]);
    const [curSlide, setCurSlide] = useState(0);
    const [errorMsg, setErrorMsg] = useState(null);
    const [loading, setLoading] = useState(false);

    async function fetchImages(getUrl) {
        try {
            setLoading(true);
            const response = await fetch(`${getUrl}?page=${page}&limit=${limit}`);
            const data = await response.json();

            if (data) {
                setImages(data);
                setLoading(false);
            }
        }
        catch (e) {
            setErrorMsg(e.message)
            setLoading(false);
        }
    }

    function handlePrevious(){
        setCurSlide(curSlide === 0 ? images.length - 1 : curSlide - 1);
    }

    function handleNext(){
        setCurSlide(curSlide === images.length - 1 ? 0 : curSlide + 1);
    }

    useEffect(() => {
        if (url !== '') fetchImages(url);
    }, [url])

    if (loading) {
        return <div>Loading...</div>
    }

    if (errorMsg) {
        return <div>Error Occurred {errorMsg}</div>
    }

    return (
        <div className="container">
            <BsArrowLeftCircleFill onClick={handlePrevious} className="arrow arrow-left" />
            {
                images && images.length ? images.map((imageItem,index) => (
                    <img key={imageItem.id} alt={imageItem.download_url} src={imageItem.download_url} className= {curSlide === index ? "current-image" : "current-image hide-current-image"} />
                )) : null
            }
            <BsArrowRightCircleFill onClick={handleNext} className="arrow arrow-right" />
            <span className="circle-indicators"> 
                {
                    images && images.length ? images.map((_,index) => <button key={index} className= {curSlide === index ? "current-indicator" : "current-indicator inactive-indicator"} onClick={() => setCurSlide(index)}> </button>) : null
                }
            </span>
        </div>
    );
}