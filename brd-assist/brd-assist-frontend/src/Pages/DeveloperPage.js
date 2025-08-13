import React, { useEffect, useState } from 'react';
import './DeveloperPage.css';
import { useNavigate } from 'react-router-dom';

const DeveloperPage = () => {
    const navigate = useNavigate();
    const [prompts, setPrompts] = useState({});
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/generated-prompts')
            .then((res) => {
                if (!res.ok) throw new Error('Failed to fetch prompts');
                return res.json();
            })
           .then((data) => {
    setPrompts(data.prompts || {});
    setError(data.error || null);
})
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    const [editedPrompts, setEditedPrompts] = useState({});
    const [saveStatus, setSaveStatus] = useState(null);

    useEffect(() => {
        if (prompts && Object.keys(prompts).length > 0) {
            setEditedPrompts(prompts);
        }
    }, [prompts]);

    const handlePromptChange = (key, value) => {
        setEditedPrompts((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const handleSave = async () => {
        setSaveStatus(null);
        try {
            const res = await fetch('http://localhost:5000/generated-prompts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompts: editedPrompts }),
            });
            if (!res.ok) throw new Error('Failed to save prompts');
            setSaveStatus('Prompts saved successfully!');
        } catch (err) {
            setSaveStatus(`Error: ${err.message}`);
        }
    };

    return (
        <div className="developer-container">
            <button
                className="return-main-btn"
                onClick={() => navigate('/')}
            >
                Back To Login Page
            </button>
            <h1>Developer Mode</h1>
            <h2>Generated Prompts</h2>
            {loading && <div>Loading...</div>}
            {error && <div style={{ color: 'red' }}>Error: {error}</div>}
            <div className="prompts-scroll-container">
                {editedPrompts && Object.keys(editedPrompts).length > 0 ? (
                    Object.entries(editedPrompts)
                        .sort(([a], [b]) => {
                            const numA = parseInt(a);
                            const numB = parseInt(b);
                            if (!isNaN(numA) && !isNaN(numB)) {
                                return numA - numB;
                            }
                            return a.localeCompare(b);
                        })
                        .map(([key, value]) => (
                            <div className="prompt-card" key={key} style={{ marginBottom: '24px' }}>
                                <div className="prompt-key"><strong>{key}</strong></div>
                                <input
                                    className="prompt-input"
                                    type="text"
                                    value={value}
                                    onChange={(e) => handlePromptChange(key, e.target.value)}
                                />
                            </div>
                        ))
                ) : !loading && (
                    <div>No prompts found.</div>
                )}
            </div>
            <button
                className="add-prompt-btn"
                style={{ marginBottom: '16px' }}
                onClick={() => {
                    const key = prompt('Enter prompt key:');
                    if (!key) return;
                    if (editedPrompts.hasOwnProperty(key)) {
                        alert('Key already exists!');
                        return;
                    }
                    const value = prompt('Enter prompt value:');
                    if (value === null) return;
                    setEditedPrompts((prev) => ({
                        ...prev,
                        [key]: value,
                    }));
                }}
                disabled={loading}
            >
                Add New Prompt
            </button>
            <button
                onClick={async () => {
                    setSaveStatus(null);
                    try {
                        const res = await fetch('http://localhost:5000/update-prompts', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(editedPrompts),
                        });
                        if (!res.ok) throw new Error('Failed to save prompts');
                        setSaveStatus('Prompts saved successfully!');
                    } catch (err) {
                        setSaveStatus(`Error: ${err.message}`);
                    }
                }}
                disabled={loading}
            >
                Save Prompts
            </button>
            {saveStatus && (
                <div style={{ marginTop: '10px', color: saveStatus.startsWith('Error') ? 'red' : 'green' }}>
                    {saveStatus}
                </div>
            )}
        </div>
    );
};

export default DeveloperPage;