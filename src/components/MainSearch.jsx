import { useState } from 'react';
import { Container, Row, Col, Form, Spinner, Alert } from 'react-bootstrap';
import { useDispatch, useSelector } from "react-redux";
import { searchJobs } from "../redux/jobsSlice";
import Job from './Job';

const MainSearch = () => {
    const [query, setQuery] = useState('');
    const { content: jobs, loading, error } = useSelector((state) => state.jobs);
    const dispatch = useDispatch();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;
        dispatch(searchJobs(query));
    };

    return (
        <Container>
            <Row>
                <Col xs={12} className="my-3">
                    <h1 className="display-5 fw-semibold">Cerca un lavoro da remoto</h1>
                </Col>
                
                <Col xs={12}>
                    <Form onSubmit={handleSubmit}>
                        <Form.Control type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Scrivi e premi Invio (es. react)" />
                    </Form>
                </Col>
        
                <Col xs={12} className="mb-5">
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

export default MainSearch;