import './App.css';
import Accordion from './components/accordion/index.jsx';
import RandomColor from './components/random-color/index.jsx';
import StarRating from './components/star-rating';
import ImageSlider from './components/image-slider';
import LoadData from './components/load-more-data'
import TreeView from './components/tree-view/index.jsx';
import QRCodeGenerator from './components/qr-code-generator/index.jsx';
import LightDarkMode from './components/light-dark-mode';
import ScrollIndicator from './components/scroll-indicator/index.jsx';
import TabTest from './components/custom-tabs/tab-test.jsx';
import ModalTest from './components/custom-modal-popup/modal-test.jsx';
import GithubProfileFinder from './components/github-profile-finder/index.jsx';
import SearchAutoComplete from './components/search-autocomplete/index.jsx';

function App() {
  return (
    <div className="App">
      {/* <Accordion/> */}
      {/* <RandomColor/> */}
      {/* <StarRating stars={10}/> */}
      {/* <ImageSlider url={'https://picsum.photos/v2/list'} limit = {'10'} page = {'1'}/> */}
      {/* <LoadData/> */}
      {/* <TreeView/> */}
      {/* <QRCodeGenerator /> */}
      {/* <LightDarkMode/> */}
      {/* <ScrollIndicator url ={'https://dummyjson.com/products?limit=100'}/> */}
      {/* <TabTest/> */}
      {/* <ModalTest/> */}
      {/* <GithubProfileFinder/> */}
      <SearchAutoComplete/>
      
    </div>
  );
}

export default App;
