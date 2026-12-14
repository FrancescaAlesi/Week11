import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router';
import { FaStar } from 'react-icons/fa';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromFavourites } from '../redux/favouritesSlice';

const Favourites = () => {
    const favourites = useSelector((state) => state.favourites.content);
    const dispatch = useDispatch();

    return (
        <Container>
            <Row>
                <Col xs={12} className="my-3">
                    <h1 className="display-5 fw-semibold">Aziende preferite</h1>
                </Col>
        
                <Col xs={12}>
                    {favourites.length === 0 ? (
                        <p className="text-muted">Nessuna azienda tra i preferiti.</p>
                    ) : (
                        favourites.map((company) => (
                            <Row key={company} className="mx-0 mt-3 p-3 align-items-center justify-content-between border rounded">
                                <Col className="d-flex align-items-center gap-2">
                                    <FaStar color="gold" size={18} />
                                    <Link to={`/company/${company}`}>{company}</Link>
                                </Col>
                
                                <Col xs="auto">
                                    <Button variant="outline-danger" size="sm" onClick={() => dispatch(removeFromFavourites(company))}>
                                        Rimuovi
                                    </Button>
                                </Col>
                            </Row>
                        ))
                    )}
                </Col>
            </Row>
        </Container>
    );
};

export default Favourites;