import { useEffect } from 'react';
import { Container, Row, Col, Spinner, Alert } from 'react-bootstrap';
import { useParams } from 'react-router';
import { useDispatch, useSelector } from "react-redux";
import { searchJobsByCompany } from "../redux/jobsSlice";
import Job from './Job';

const CompanySearchResults = () => {
    const { company } = useParams();
    const { content: jobs, loading, error } = useSelector((state) => state.jobs);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(searchJobsByCompany(company));
    }, [company, dispatch]);

    return (
        <Container>
            <Row>
                <Col className="my-3">
                    <h1 className="display-5 fw-semibold">Offerte di {company}</h1>
                    {loading && <Spinner animation="border" className="mt-4" />}
                    {error && (
                        <Alert variant="danger" className="mt-4">
                            {error}
                        </Alert>
                    )}
                    {!loading && !error && jobs.map((jobData) => <Job key={jobData._id} data={jobData} />)}
                </Col>
            </Row>
        </Container>
    );
};

export default CompanySearchResults;