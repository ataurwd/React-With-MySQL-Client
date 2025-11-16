import React from 'react';
import axios from 'axios';
import { useState } from 'react';
import { useEffect } from 'react';

const GetData = () => {

    const [data, setData] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:5000/contacts")
            .then(res => {
            setData(res.data);
            })
            .catch(err => {
            console.error("Error fetching data: ", err);
            });
    }, [])

    return (
        <div>
            {data.map((item) => (
                <h2 key={item.id}>{ item.name}</h2>
            ))}
        </div>
    );
};

export default GetData;