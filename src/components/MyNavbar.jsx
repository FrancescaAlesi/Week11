import { Navbar, Container, Nav } from "react-bootstrap";
import { Link } from "react-router";
import { useSelector } from "react-redux";

const MyNavbar = () => {
    const favouritesCount = useSelector(
        (state) => state.favourites.content.length
    );

    return (
        <Navbar bg='dark' variant='dark' expand='lg' className='mb-4'>
            <Container>
                <Navbar.Brand as={Link} to="/">
                    Remote Jobs
                </Navbar.Brand>

                <Nav className='ms-auto'>
                    <Nav.Link as={Link} to="/">
                        Cerca
                    </Nav.Link>

                    <Nav.Link as={Link} to="/favourites">
                        Preferiti ({favouritesCount})
                    </Nav.Link>
                </Nav>
            </Container>
        </Navbar>
    )
}

export default MyNavbar