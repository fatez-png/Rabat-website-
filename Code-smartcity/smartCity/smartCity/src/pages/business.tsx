import React, { useEffect, useState } from "react";
import { Image, Input, Button, Drawer, DrawerContent, DrawerHeader, DrawerBody, DrawerFooter } from "@nextui-org/react";
import "../styling/business.css";
import BusinessCards from '../BusinessCards';

type BusinessData = {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  type: string;
};

const BusinessPage: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCard, setSelectedCard] = useState<BusinessData | null>(null);
  const [businessData, setBusinessData] = useState<BusinessData[]>([]);
  const [news, setNews] = useState<any[]>([]);

  useEffect(() => {
    document.documentElement.classList.add("tourism-page");
    return () => {
      document.documentElement.classList.remove("tourism-page");
    };
  }, []);

  useEffect(() => {
    fetchBusinessData();
    fetchNews();
  }, []);

  const fetchBusinessData = async () => {
    try {
      const response = await fetch("http://localhost:8081/api/businesses/all");
      const data = await response.json();
      setBusinessData(data);
    } catch (error) {
      console.error("Error fetching business data:", error);
    }
  };

  const fetchNews = async () => {
    try {
      const response = await fetch(`https://gnews.io/api/v4/search?q=Rabat&lang=fr&token=20cceb9f064469a52c2324ab1895c845`);
      const data = await response.json();
      const filteredNews = data.articles.filter((article: any) => article.title.includes("Rabat") || article.description.includes("Rabat"));
      setNews(filteredNews.slice(0, 4)); // Show only 4 news articles
    } catch (error) {
      console.error('Error fetching news:', error);
    }
  };

  const handleCardClick = (card: BusinessData) => {
    setSelectedCard(card);
    setIsOpen(true);
  };

  const renderCards = (cards: BusinessData[]) => {
    return (
      <div className="card-container">
        {cards.map((card) => (
          <div key={card.id} className="card" onClick={() => handleCardClick(card)}>
            <img src={card.imageUrl} alt={card.name} className="card-image centered-image" style={{ width: '270px', height: '180px', objectFit: 'cover', marginBottom: '10px' }} />
            <h4 style={{ color: "#19222b", fontWeight: 'bold' }}>{card.name}</h4>
            <p style={{ color: "#19222b" }}>{card.description}</p>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="page-background" style={{ minHeight: "100vh", padding: "20px" }}>
      {/* Page Content */}
      <div className="page-content">
        <div className="banner-container">
          <Image
            alt="Business Banner"
            className="banner-image"
            src="https://leaseaabc.com/wp-content/uploads/2023/07/all-american-business-centers-skyscrapers-blue-sky.jpg"
            width="100%"
            height={500}
            style={{ filter: 'brightness(70%)' }} // Smooth black shadow over the image
          />
          <div
            style={{
              position: 'absolute',
              top: '90%',
              left: '50%',
              transform: 'translateX(-50%)',
              color: '#e5ded6',
              zIndex: 1000,
              fontSize: '100px',
              fontWeight: 'bold',// Smooth black shadow
            }}
          >
            BUSINESSES
          </div>
        </div>

        {/* BusinessCards Section */}
        <div style={{ marginTop: '350px' }}>
          <BusinessCards />
        </div>
      <p>
      Dive into the vibrant business ecosystem of Rabat, where tradition meets innovation. From bustling business districts to emerging tech hubs, the city offers endless opportunities for entrepreneurs, startups, and established enterprises. Discover key players, coworking spaces, and resources to take your business to the next level. Browse our curated list below to learn more about Rabat's dynamic business environment and connect with the tools to succeed.
      </p>

      {/* News Section */}
      <h3>Latest News about Rabat</h3>
      <div className="news-section" style={{ marginTop: '20px', marginBottom: '20px', display: 'flex', justifyContent: 'center' }}>
        
        <div className="news-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
          {news.map((article, index) => (
            <div key={index} className="news-article" style={{ backgroundImage: `url(${article.image})`, backgroundSize: 'cover', backgroundPosition: 'center', padding: '20px', borderRadius: '8px', color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', position: 'relative', height: '200px', width: '500px' }}>
              <a href={article.url} target="_blank" rel="noopener noreferrer" style={{ color: '#e5ded6', textDecoration: 'none', fontWeight: 'bold', position: 'absolute', bottom: '10px', left: '10px' }}>
                {article.title}
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Discover Section */}
      <div
        className="discover-section"
        style={{
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          marginTop: '50px',
          backgroundColor: '#e5ded6',
          height: '250px',
          overflow: 'hidden',
        }}>
        <div
          className="discover-text"
          style={{
            flex: 1,
            padding: '20px',
            backgroundColor: '#e5ded6',
            clipPath: 'polygon(0 0, 100% 0, calc(100% - 50px) 100%, 0 100%)',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'flex-start',
          }}
        >
          <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '10px' }}>
          Thriving Business Hub: Rabat’s Economic Landscape
          </h3>
          <p
            style={{
              fontSize: '16px',
              color: '#19222b',
              lineHeight: '1.5',
              margin: '0',
              textAlign: 'left',
            }}
          >
            Rabat stands as a vital center for Morocco’s business and economic development. The city is home to a dynamic mix of industries, from thriving technology hubs like Technopolis to the bustling corporate offices in Agdal. Entrepreneurs and investors are drawn to Rabat’s stable economy, strategic location, and forward-thinking infrastructure.
          </p>
        </div>
        <div
          className="discover-image"
          style={{
            flex: 1,
            height: '100%',
            clipPath: 'polygon(50px 0, 100% 0, 100% 100%, 0 100%)',
          }}
        >
          <Image
            alt="Attractions"
            src="https://cdn.vietnambiz.vn/2019/12/18/photo-1-1576662924387140450795.jpg"
            width="100%"
            height="100%"
            style={{
              objectFit: 'cover',
              borderRadius: '0px',
            }}
          />
        </div>
      </div>

        {/* Cards Section */}
        <div style={{ marginTop: '20px' }}>
          <h3 style={{ textAlign: 'left', marginBottom:'30px', marginTop:'30px' }}>Most known Business Centers:</h3>
          {renderCards(businessData)}
        </div>
      </div>
      <Drawer isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <DrawerContent>
          <DrawerHeader className="flex flex-col gap-1">{selectedCard?.name}</DrawerHeader>
          <DrawerBody>
            <Image
              alt={selectedCard?.name}
              className="object-cover rounded-xl"
              src={selectedCard?.imageUrl}
              width={270}
              height={180} // Ensure consistent height
            />
            <p>{selectedCard?.description}</p>
          </DrawerBody>
          <DrawerFooter>
            <Button color="danger" variant="flat" onClick={() => setIsOpen(false)}>
              Close
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
      
    </div>
  );
};

export default BusinessPage;
