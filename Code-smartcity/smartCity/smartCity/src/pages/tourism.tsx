import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardBody, Image, Button, Drawer, DrawerContent, DrawerHeader, DrawerBody, DrawerFooter, Link, useDisclosure } from "@nextui-org/react";
import "../styling/tourism.css";

type TourismData = {
  id: number;
  name: string;
  description: string;
  address: string;
  type: string;
  imageUrl: string;
  latitude: number;
  longitude: number;
};

const TourismPage: React.FC = () => {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [backdrop, setBackdrop] = useState<"opaque" | "transparent" | "blur" | undefined>("opaque");
  const [showMoreRestaurants, setShowMoreRestaurants] = useState(false);
  const [showMoreHotels, setShowMoreHotels] = useState(false);
  const [showMoreAttractions, setShowMoreAttractions] = useState(false);
  const [showMoreATMs, setShowMoreATMs] = useState(false);
  const [showMoreTheatres, setShowMoreTheatres] = useState(false);
  const [selectedCard, setSelectedCard] = useState<TourismData | null>(null);
  const [tourismData, setTourismData] = useState<TourismData[]>([]);

  useEffect(() => {
    fetchTourismData();
  }, []);

  const fetchTourismData = async () => {
    try {
      const response = await fetch("http://localhost:8081/api/tourism/all");
      const data = await response.json();
      console.log("Fetched data:", data); // Add this line to verify the fetched data
      setTourismData(data);
    } catch (error) {
      console.error("Error fetching tourism data:", error);
    }
  };

  const handleBackdropChange = (card: TourismData) => {
    setSelectedCard(card);
    setBackdrop("opaque");
    onOpen();
  };

  const filterItems = (type: string) => {
    return tourismData.filter((item) => item.type.toLowerCase() === type.toLowerCase());
  };

  const filteredRestaurants = filterItems("restaurant");
  const filteredHotels = filterItems("hotel");
  const filteredAttractions = filterItems("attraction");
  const filteredATMs = filterItems("atm");
  const filteredTheatres = filterItems("theatre");

  return (
    <div className="page-background" style={{ minHeight: "100vh", padding: "20px" }}>
      {/* Page Content */}
      <div className="page-content">
        <div className="banner-container">
          <Image
            alt="Tourism Banner"
            className="banner-image"
            src="src/assets/rabatshadow.png"
            width="100%"
            height={500}
            style={{ filter: 'brightness(70%)' }}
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
              fontWeight: 'bold',
            }}
          >
            TOURISM
          </div>
          <p className="intro-text">Discover the beauty and charm of Rabat with our curated experiences and tours!</p>
        </div>

        {/* Hotels Section */}
        <div className="section">
          <p className="intro-text">Discover the beauty and charm of Rabat with our curated experiences and tours!</p>
          <div
            className="discover-section"
            style={{
              display: 'flex',
              alignItems: 'center',
              position: 'relative',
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
              Stay in Style: Discover Rabat's Finest Hotels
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
                Rabat offers a wide array of accommodations to suit every traveler's taste and budget. From luxurious 5-star hotels with breathtaking views of the Atlantic Ocean to charming boutique stays in the heart of the medina, the city ensures comfort and elegance. Whether you're visiting for business or leisure, Rabat's hotels provide world-class amenities, including fine dining restaurants, spa facilities, and personalized services.</p>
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
                alt="Hotels"
                src="https://www.usatoday.com/gcdn/-mm-/05b227ad5b8ad4e9dcb53af4f31d7fbdb7fa901b/c=0-64-2119-1259/local/-/media/USATODAY/USATODAY/2014/08/13/1407953244000-177513283.jpg"
                width="100%"
                height="100%"
                style={{
                  objectFit: 'cover',
                  borderRadius: '0px',
                }}
              />
            </div>
          </div>

          <div className="section-bar">
            <div className="section-title">
              <h3>Hotels</h3>
              <p>Find the best places to stay in Rabat.</p>
            </div>
          </div>

          <div style={{ position: 'relative', marginBottom: '40px' }}>
            <div className="card-container">
              {filteredHotels.slice(0, showMoreHotels ? filteredHotels.length : 3).map((hotel) => (
                <Card key={hotel.id} className="py-4 card-animation">
                  <CardHeader className="pb-0 pt-2 px-4 flex-col items-start">
                    <h4 className="font-bold text-large">{hotel.name}</h4>
                  </CardHeader>
                  <CardBody className="overflow-visible py-2">
                    <Image
                      alt={hotel.name}
                      className="object-cover rounded-xl"
                      src={hotel.imageUrl}
                      width={270}
                      height={180}
                    />
                    <Button size="sm" color="primary" variant="flat" className="mt-2" style={{ backgroundColor: "#eb5a4e", color: "#19222b", fontWeight: "bold" }} onPress={() => handleBackdropChange(hotel)}>
                      Open Drawer
                    </Button>
                  </CardBody>
                </Card>
              ))}
            </div>
            <Link className="view-more-link" style={{ position: 'absolute', bottom: '-30px', right: '10px', textDecoration: 'underline', cursor: 'pointer' }} onClick={() => setShowMoreHotels(!showMoreHotels)}>
              {showMoreHotels ? "View Less" : "View More"}
            </Link>
          </div>
        </div>

        {/* Restaurants Section */}
        <div className="section1">
          <div
            className="discover-section"
            style={{display: 'flex',alignItems: 'center',
              position: 'relative',
              backgroundColor: '#e5ded6',
              height: '250px',
              overflow: 'hidden',
            }}
          >
            <div
              className="discover-image"
              style={{
                flex: 1,
                height: '100%',
                clipPath: 'polygon(0 0, calc(100% - 50px) 0, 100% 100%, 0 100%)',  // Flipped diagonal
              }}
            >
              <Image
                alt="Restaurants"
                src="https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg"
                width="100%"
                height="100%"
                style={{
                  objectFit: 'cover',
                  borderRadius: '0px',
                }}
              />
            </div>
            <div
              className="discover-text"
              style={{
                flex: 1,
                padding: '20px',
                backgroundColor: '#e5ded6',
                // Flipped diagonal
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'flex-start',
              }}
            >
              <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '10px' }}>
                Savor Rabat's Culinary Delights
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
                Rabat is a treasure trove of flavors, offering a diverse mix of
                traditional Moroccan dishes and international cuisine. From charming
                riad-style restaurants in the old medina to modern eateries along the
                coastline, Rabat invites you to indulge in its vibrant food culture.
              </p>
            </div>
            
          </div>

          <div className="section-bar">

            <div className="section-title">
              <h3>Restaurants</h3>
              <p>Explore the best dining options in Rabat.</p>
            </div>
          </div>


          <div style={{ position: 'relative', marginBottom: '40px' }}>
            <div className="card-container">
              {filteredRestaurants.slice(0, showMoreRestaurants ? filteredRestaurants.length : 3).map((restaurant) => (
                <Card key={restaurant.id} className="py-4 card-animation">
                  <CardHeader className="pb-0 pt-2 px-4 flex-col items-start">
                    <h4 className="font-bold text-large">{restaurant.name}</h4>
                  </CardHeader>
                  <CardBody className="overflow-visible py-2">
                    <Image
                      alt={restaurant.name}
                      className="object-cover rounded-xl"
                      src={restaurant.imageUrl}
                      width={270}
                      height={180}
                    />
                    <Button size="sm" color="primary" variant="flat" className="mt-2" style={{ backgroundColor: "#eb5a4e", color: "#19222b", fontWeight: "bold" }} onPress={() => handleBackdropChange(restaurant)}>
                      Open Drawer
                    </Button>
                  </CardBody>
                </Card>
              ))}
            </div>
            <Link className="view-more-link" style={{ position: 'absolute', bottom: '-30px', right: '10px', textDecoration: 'underline', cursor: 'pointer' }} onClick={() => setShowMoreRestaurants(!showMoreRestaurants)}>
              {showMoreRestaurants ? "View Less" : "View More"}
            </Link>
          </div>
        </div>

        {/* Tourist Attractions Section */}
        <div className="section1">
        <div
            className="discover-section"
            style={{
              display: 'flex',
              alignItems: 'center',
              position: 'relative',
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
              Unmissable Sights: Explore Rabat’s Iconic Landmarks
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
                Rabat is a city brimming with history and culture, offering a treasure trove of attractions for visitors. Marvel at the grandeur of the Hassan Tower, a UNESCO World Heritage Site, or take a stroll through the tranquil Chellah necropolis, steeped in centuries of history. Don’t miss the Kasbah of the Udayas, a stunning fortress with panoramic ocean views, and the Royal Palace, an emblem of Moroccan heritage.</p>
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
                src="https://s7g10.scene7.com/is/image/barcelo/rabat-attractions_chellah-necropolis?&&fmt=webp-alpha&qlt=75&wid=1200&fit=crop,1"
                width="100%"
                height="100%"
                style={{
                  objectFit: 'cover',
                  borderRadius: '0px',
                }}
              />
            </div>
          </div>
          <div className="section-bar">
            <div className="section-title">
              <h3>Tourist Attractions</h3>
              <p>Discover the must-visit places in Rabat.</p>
            </div>
          </div>
          <div style={{ position: 'relative', marginBottom: '40px' }}>
            <div className="card-container">
              {filteredAttractions.slice(0, showMoreAttractions ? filteredAttractions.length : 3).map((attraction) => (
                <Card key={attraction.id} className="py-4 card-animation">
                  <CardHeader className="pb-0 pt-2 px-4 flex-col items-start">
                    <h4 className="font-bold text-large">{attraction.name}</h4>
                  </CardHeader>
                  <CardBody className="overflow-visible py-2">
                    <Image
                      alt={attraction.name}
                      className="object-cover rounded-xl"
                      src={attraction.imageUrl}
                      width={270}
                      height={180}
                    />
                    <Button size="sm" color="primary" variant="flat" className="mt-2" style={{ backgroundColor: "#eb5a4e", color: "#19222b", fontWeight: "bold" }} onPress={() => handleBackdropChange(attraction)}>
                      Open Drawer
                    </Button>
                  </CardBody>
                </Card>
              ))}
            </div>
            <Link className="view-more-link" style={{ position: 'absolute', bottom: '-30px', right: '10px', textDecoration: 'underline', cursor: 'pointer' }} onClick={() => setShowMoreAttractions(!showMoreAttractions)}>
              {showMoreAttractions ? "View Less" : "View More"}
            </Link>
          </div>
        </div>

        {/* ATMs Section */}
        <div className="section1">
        <div
            className="discover-section"
            style={{display: 'flex',alignItems: 'center',
              position: 'relative',
              backgroundColor: '#e5ded6',
              height: '250px',
              overflow: 'hidden',
            }}
          >
            <div
              className="discover-image"
              style={{
                flex: 1,
                height: '100%',
                clipPath: 'polygon(0 0, calc(100% - 50px) 0, 100% 100%, 0 100%)',  // Flipped diagonal
              }}
            >
              <Image
                alt="Restaurants"
                src="https://www.axisbank.com/images/default-source/progress-with-us_new/mini-bank.jpg"
                width="100%"
                height="100%"
                style={{
                  objectFit: 'cover',
                  borderRadius: '0px',
                }}
              />
            </div>
            <div
              className="discover-text"
              style={{
                flex: 1,
                padding: '20px',
                backgroundColor: '#e5ded6',
                // Flipped diagonal
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'flex-start',
              }}
            >
              <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '10px' }}>
              Convenient Banking: Locate ATMs Across Rabat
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
                Navigating Rabat is easier with quick access to ATMs scattered throughout the city. Whether you’re in the bustling medina, near popular tourist landmarks, or in quiet residential areas, reliable ATMs from major Moroccan and international banks are readily available. Most ATMs support debit and credit card withdrawals, making cash access seamless for both residents and visitors.
              </p>
            </div>
            
          </div>
          <div className="section-bar">
            <div className="section-title">
              <h3>ATMs</h3>
              <p>Locate the nearest ATMs in Rabat.</p>
            </div>
          </div>
          <div style={{ position: 'relative', marginBottom: '40px' }}>
            <div className="card-container">
              {filteredATMs.slice(0, showMoreATMs ? filteredATMs.length : 3).map((atm) => (
                <Card key={atm.id} className="py-4 card-animation">
                  <CardHeader className="pb-0 pt-2 px-4 flex-col items-start">
                    <h4 className="font-bold text-large">{atm.name}</h4>
                  </CardHeader>
                  <CardBody className="overflow-visible py-2">
                    <Image
                      alt={atm.name}
                      className="object-cover rounded-xl"
                      src={atm.imageUrl}
                      width={270}
                      height={180}
                    />
                    <Button size="sm" color="primary" variant="flat" className="mt-2" style={{ backgroundColor: "#eb5a4e", color: "#19222b", fontWeight: "bold" }} onPress={() => handleBackdropChange(atm)}>
                      Open Drawer
                    </Button>
                  </CardBody>
                </Card>
              ))}
            </div>
            <Link className="view-more-link" style={{
              position: 'absolute', bottom: '-30px', right: '10px', textDecoration: 'underline', cursor: 'pointer'
            }} onClick={() => setShowMoreATMs(!showMoreATMs)}>
              {showMoreATMs ? "View Less" : "View More"}
            </Link>
          </div>
        </div>

        {/* Theatres Section */}
        <div className="section1">
        <div
            className="discover-section"
            style={{
              display: 'flex',
              alignItems: 'center',
              position: 'relative',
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
              Curtains Up: Rabat’s Vibrant Theatre Scene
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
                Rabat’s theatres are at the heart of its cultural pulse, showcasing a rich variety of performances ranging from traditional Moroccan storytelling to contemporary plays and international shows. Visit the Mohamed V National Theatre, a grand venue hosting captivating performances year-round, or explore local art spaces like Théâtre La FOL for more intimate productions. </p>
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
                src="https://d26oc3sg82pgk3.cloudfront.net/files/media/edit/image/53890/article_full%403x.jpg"
                width="100%"
                height="100%"
                style={{
                  objectFit: 'cover',
                  borderRadius: '0px',
                }}
              />
            </div>
          </div>
          <div className="section-bar">
            <div className="section-title">
              <h3>Theatres</h3>
              <p>Enjoy the best entertainment in Rabat.</p>
            </div>
          </div>
          <div style={{ position: 'relative', marginBottom: '40px' }}>
            <div className="card-container" style={{ position: 'relative', minHeight: '200px' }}>
              {filteredTheatres.slice(0, showMoreTheatres ? filteredTheatres.length : 3).map((theatre) => (
                <Card key={theatre.id} className="py-4 card-animation">
                  <CardHeader className="pb-0 pt-2 px-4 flex-col items-start">
                    <h4 className="font-bold text-large">{theatre.name}</h4>
                  </CardHeader>
                  <CardBody className="overflow-visible py-2">
                    <Image
                      alt={theatre.name}
                      className="object-cover rounded-xl"
                      src={theatre.imageUrl}
                      width={270}
                      height={180}
                    />
                    <Button size="sm" color="primary" variant="flat" className="mt-2" style={{ backgroundColor: "#eb5a4e", color: "#19222b", fontWeight: "bold" }} onPress={() => handleBackdropChange(theatre)}>
                      Open Drawer
                    </Button>
                  </CardBody>
                </Card>
              ))}
            </div>
            <Link className="view-more-link" style={{ position: 'absolute', bottom: '-30px', right: '10px', textDecoration: 'underline', cursor: 'pointer' }} onClick={() => setShowMoreTheatres(!showMoreTheatres)}>
              {showMoreTheatres ? "View Less" : "View More"}
            </Link>
          </div>
        </div>
      </div>
      <Drawer backdrop={backdrop} isOpen={isOpen} onOpenChange={onOpenChange}>
        <DrawerContent>
          {(onClose) => (
            <>
              <DrawerHeader className="flex flex-col gap-1">{selectedCard?.name}</DrawerHeader>
              <DrawerBody>
                <Image
                  alt={selectedCard?.name}
                  className="object-cover rounded-xl"
                  src={selectedCard?.imageUrl}
                  width={270}
                />
                <p><strong>Description:</strong></p>
                <p>{selectedCard?.description}</p>
                <p><strong>Address:</strong></p>
                <p>{selectedCard?.address}</p>
              </DrawerBody>
              <DrawerFooter>
                <Button color="danger" variant="flat" onPress={onClose}>
                  Close
                </Button>
              </DrawerFooter>
            </>
          )}
        </DrawerContent>
      </Drawer>
    </div>
  );
};

export default TourismPage;
