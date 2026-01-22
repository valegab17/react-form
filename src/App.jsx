import { useState } from 'react'
import AppArticle from './components/AppArticle'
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
      <div>
     {
      articles.map( (article, i) => <AppArticle key={i} title={article} />)
     }
     <form onSubmit={handleSubmit}>
     <input type="text" value={newPost} onChange={(e) => setNewPost(e.target.value)} />
     <input type="submit" value="aggiungi nuovo post" />

     </form>
      </div>
     
    </> 
  )
}

export default App
 