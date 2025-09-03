import React, { useState } from 'react';
import { movies } from './data.js'
const Movies = () => {
    const [movieList, setMovieList] = useState(movies);

    const filterByCategory = (cat) => {
        setMovieList(movies.filter((data) => data.category == cat))
    }
    return (
        <>
            <div className='my-3 mx-auto' style={{ width: '1000px', margin: 'auto' }}>
                <div className='mx-auto text-center'>
                    <button type="button" className="btn btn-outline-primary mx-3" onClick={() => setMovieList(movies)}>All</button>
                    <button type="button" className="btn btn-outline-primary mx-3" onClick={() => filterByCategory('Action')}>Action</button>
                    <button type="button" className="btn btn-outline-success mx-3" onClick={() => filterByCategory('Thriller')}>Thriller</button>
                    <button type="button" className="btn btn-outline-info mx-3" onClick={() => filterByCategory('Animation')}>Animation</button>
                    <button type="button" className="btn btn-outline-warning mx-3" onClick={() => filterByCategory('Horror')}>Horror</button>
                    <button type="button" className="btn btn-outline-info mx-3" onClick={() => filterByCategory('Drama')}>Drama</button>
                    <button type="button" className="btn btn-outline-light mx-3" onClick={() => filterByCategory('Sci-Fi')}>Sci-Fi</button>
                </div></div>

            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexWrap: 'wrap',
                textAlign: 'center',
                width: '100%',
                maxWidth: '1300px',
                margin: 'auto',
                marginTop: '1.5rem'
            }}>

                {movieList.map((data) => <div key={data.id} style={{ maxWidth: '280px', textAlign: 'center' }}>
                    <div style={{ padding: '10px' }} className="hover_effect">
                        <img src={data.poster_path} alt="" style={{ width: '200px', height: '280px', borderRadius: '10px', border: '3px solid green' }} />
                    </div>
                    <h5>{data.title}</h5>
                    <p>{data.release_date}</p>

                </div>)}
            </div>
        </>
    )
}

export default Movies;
