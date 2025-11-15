import React from 'react'
import axios from 'axios'
import { useGlobalContext } from '../Context/Context';
import { useQuery } from '@tanstack/react-query';

//Api key from Unsplash website
const url = `https://api.unsplash.com/search/photos?client_id=K-h9-PW5YXDWuyqryNQGONtrLvMee9AqoO8FuUbVMCE`;

export const Gallery = () => {
  const {searchTerm} = useGlobalContext();
  
  //This is coming from TanStack
  //here we can pass two things one is key and function
  const response = useQuery({
    queryKey:["images",searchTerm],
    queryFn: async () => {
      const result = await axios.get(`${url}&query=${searchTerm}`);
      return result.data;
    }
  });
  console.log(response.data);

  if(response.isLoading){
    return(
      <section>
        <h2>Loading.......</h2>
      </section>
    )
  }

  if(response.isError){
    return (
      <section>
        <h2>This is Error</h2>
      </section>
    )
  }


  return (
   <section className='image-container'>{response.data.results.map((item) => {
    const url = item?.urls?.regular;
    return(
      <img src={url} alt={item.description} key={item.id} className='img'/>
    )
  })}</section> );
}

