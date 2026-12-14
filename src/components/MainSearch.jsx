import { useState } from 'react';
import { Container, Row, Col, Form, Spinner, Alert } from 'react-bootstrap';
import Job from './Job';
import { API_URL } from '../api';

const MainSearch = () => {
    const [query, setQuery] = useState('');
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;

        setLoading(true);
        setError(null);

        try {
            const response = await fetch(`${API_URL}?search=${encodeURIComponent(query)}&limit=20`);
            if (response.ok) {
                const { data } = await response.json();
                setJobs(data);
            } else {
                setError('Errore durante il recupero delle offerte di lavoro.');
            }
        } catch (err) {
            setError('Errore di rete durante la ricerca.');
        } finally {
            setLoading(false);
        }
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