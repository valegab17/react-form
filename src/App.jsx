import { useState } from 'react'
import AppArticle from './components/AppArticle'
import 'bootstrap/dist/css/bootstrap.min.css';
const originalArticles = [
  'Come fare la carbonara',
  'Come fare la amatriciana',
  'Come fare la gricia',
];
function App() { 

  const [articles, setArticles] = useState(originalArticles)
  const [newPost, setNewPost] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault();
    setArticles([...articles, newPost ]);
    setNewPost("")
    //prende i singoli elementi e li spalma all'interno di questo array Spread crea un nuovo array ogni volta
    
  }
  console.log(handleSubmit);
return (
    <>
      <div className='container-md d-flex justify-content-center flex-column  min-vh-100 align-items-center border border-secondary'>
     {
      articles.map( (article, i) => <AppArticle key={i} title={article} />)
     }
     <form onSubmit={handleSubmit} >
     <input type="text" value={newPost} onChange={(e) => setNewPost(e.target.value)} />
     <input type="submit" value="Aggiungi nuovo articolo" className='bg-success border-0 p-2 mb-3 rounded ms-2'/>

     </form>
      </div>
     
    </> 
  )
}

export default App
 