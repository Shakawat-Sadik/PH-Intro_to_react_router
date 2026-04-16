import React from 'react';
import { useLoaderData } from 'react-router';
import Quote from './1.4.1_SingleQuotes/1.4.1_SingleQuotes';

const Quotes = () => {
    const {quotes} = useLoaderData();
    console.dir(quotes);
    return (
        <div>
            <h2>These are the motivational quotes</h2>
            <p>Total quotes: {quotes.length}</p>
            <div className="grid grid-cols-5 gap-2">
                {
                    quotes.map((xQuote, index) => <Quote key={index} xQuote={xQuote} />)
                }
            </div>
        </div>
    );
};

export default Quotes;