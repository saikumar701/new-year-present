import { useState } from 'react';
import CountdownTimer from './components/CountdownTimer';
import SurpriseIntro from './components/SurpriseIntro';
import ReadyCheck from './components/ReadyCheck';
import HappyNewYear from './components/HappyNewYear';
import MusicPage from './components/MusicPage';
import GalleryPage from './components/GalleryPage';
import BouquetPage from './components/BouquetPage';
import WishPage from './components/WishPage';
import PromisePage from './components/PromisePage';
import QAFeedbackPage from './components/QAFeedbackPage';


type Page =
  | 'countdown'
  | 'surprise'
  | 'ready'
  | 'newyear'
  | 'music'
  | 'gallery'
  | 'bouquet'
  | 'wish'
  | 'promise'
  | 'feedback'; // ✅ ADDED

const TEST_MODE = false; // 🔥 turn OFF before deployment

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('countdown');
  const [fadeOut, setFadeOut] = useState(false);

  const navigateTo = (page: Page) => {
    setFadeOut(true);
    setTimeout(() => {
      setCurrentPage(page);
      setFadeOut(false);
    }, 300);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'countdown':
        return (
          <CountdownTimer
            testMode={TEST_MODE}
            onComplete={() => navigateTo('surprise')}
          />
        );

      case 'surprise':
        return <SurpriseIntro onNext={() => navigateTo('ready')} />;

      case 'ready':
        return <ReadyCheck onReady={() => navigateTo('newyear')} />;

      case 'newyear':
        return <HappyNewYear onNavigate={navigateTo} />;

      case 'music':
        return <MusicPage onBack={() => navigateTo('newyear')} />;

      case 'gallery':
        return <GalleryPage onBack={() => navigateTo('newyear')} />;

      case 'bouquet':
        return <BouquetPage onBack={() => navigateTo('newyear')} />;

      case 'wish':
        return <WishPage onBack={() => navigateTo('newyear')} />;

      case 'promise': // ✅ ADDED
        return <PromisePage onBack={() => navigateTo('newyear')} />;
      
        case 'feedback':
         return <QAFeedbackPage onBack={() => navigateTo('newyear')} />;

      default:
        return null;
    }
  };

  return (
    <div className={`app-container ${fadeOut ? 'fade-out' : 'fade-in'}`}>
      {renderPage()}
    </div>
  );
}

export default App;
