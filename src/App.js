import logo from './logo.svg';
import './App.css';

const data = [
  { category: "Sports", products: "(Bat, Ball , Tennis bat, Badminton)" },

]

function App() {
  return (
    <div className="App" style={{ display: 'flex', flexDirection: 'column' }}>
      <h1>Product And Category</h1>

      <div>
        <form>
          <input name="query" placeholder='Category' />
          <button type="submit">ADD</button>
        </form>
      </div>

      <div>
        <form>
          <input name="query" placeholder='Product' />
          <button type="submit">ADD</button>
        </form>

      </div>
      <div> <table>
        <tr>
          <th>Category</th>
          <th>Products</th>
        </tr>
        {data.map((val, key) => {
          return (
            <tr key={key}>
              <td>{val.category}</td>
              <td>{val.products}</td>
            </tr>
          )
        })}
      </table></div>
    </div>
  );
}

export default App;
