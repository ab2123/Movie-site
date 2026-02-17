function App() {
  return (
    <div className="topnav">
      <a class="active" href="#">Movies Site</a>
      <div>
        <form role="search" id="form">
          <input type="search" id="query" name ="q" placeholder="search.."/>
         </form>
      </div>
    </div>
  );
}
 
export default App;
