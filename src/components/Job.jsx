import { Row, Col } from "react-bootstrap";
import { Link } from "react-router";
import { FaStar, FaRegStar } from 'react-icons/fa';
import { useSelector, useDispatch } from "react-redux";
import { addToFavourites, removeFromFavourites } from "../redux/favouritesSlice";

const Job = ({ data }) => {
    const favourites = useSelector((state) => state.favourites.content);
    const dispatch = useDispatch();
    const isFavourite = favourites.includes(data.company_name);

    return (
        <Row className='mx-0 mt-3 p-3 align-items-center border rounded'>
            <Col xs={4} className='d-flex align-items-center gap-2'>
                {isFavourite ? (
                    <FaStar color='gold' size={18} className='star-icon' onClick={() => dispatch(removeFromFavourites(data.company_name))} />
                ) : (
                    <FaRegStar color='gold' size={18} className='star-icon' onClick={() => dispatch(addToFavourites(data.company_name))} />
                )}
                <Link to={`/company/${data.company_name}`}>{data.company_name}</Link>
            </Col>

            <Col xs={8}>
                <a href={data.url} target="_blank" rel="noreferrer">
                    {data.title}
                </a>
            </Col>
        </Row>
    )
}

export default Job