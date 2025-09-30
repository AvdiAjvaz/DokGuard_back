import React, { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';

const ShowDoc = () => {
  const [documentUrl, setDocumentUrl] = useState('');
  const history = useHistory();

  useEffect(() => {
    // Fetch the uploaded document from the server (e.g., an API call)
    // setDocumentUrl(fetchedDocumentUrl);
    setDocumentUrl('/path-to-uploaded-doc.pdf'); // Example path
  }, []);

  const handleNext = () => {
    history.push('/set-stamp');
  };

  return (
    <div className="container mt-5">
      <h2>Uploaded Document</h2>
      {documentUrl && (
        <iframe src={documentUrl} width="100%" height="500px" title="Uploaded Document" />
      )}
      <button className="btn btn-primary mt-3" onClick={handleNext}>
        Set Stamp Position
      </button>
    </div>
  );
};

export default ShowDoc;
