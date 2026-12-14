import { useEffect, useState } from 'react';
import { Container, Row, Col, Spinner, Alert } from 'react-bootstrap';
import { useParams } from 'react-router';
import Job from './Job';
import { API_URL } from '../api';

const CompanySearchResults = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { company } = useParams();

    useEffect(() => {
        const getJobs = async () => {
            setLoading(true);
            setError(null);

            try {
                const response = await fetch(`${API_URL}?company=${encodeURIComponent(company)}`);
                if (response.ok) {
                    const { data } = await response.json();
                    setJobs(data);
                } else {
                    setError('Errore nel caricamento delle offerte aziendali.');
                }
            } catch (err) {
                setError('Errore di rete.');
            } finally {
                setLoading(false);
            }
        };

        getJobs();
    }, [company]);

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