import React, { useEffect, useState } from "react";
import { Image, Button, Drawer, DrawerContent, DrawerHeader, DrawerBody, DrawerFooter, Tooltip, useDisclosure } from "@nextui-org/react";
import { FaEdit, FaTrashAlt } from "react-icons/fa";
import "../styling/students.css";
import MustSees from '../MustSees';

type StudentData = {
  id: number;
  name: string;
  description: string;
  address: string;
  type: string;
  imageUrl: string;
  details: string;
  latitude: number;
  longitude: number;
};

const StudentsPage: React.FC = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [activeTab, setActiveTab] = useState("universities");
  const [selectedCard, setSelectedCard] = useState<StudentData | null>(null);
  const [studentData, setStudentData] = useState<StudentData[]>([]);

  useEffect(() => {
    fetchStudentData();
  }, []);

  const fetchStudentData = async () => {
    try {
      const response = await fetch("http://localhost:8081/api/students/all");
      const data = await response.json();
      setStudentData(data);
    } catch (error) {
      console.error("Error fetching student data:", error);
    }
  };

  const handleCardClick = (card: StudentData) => {
    setSelectedCard(card);
    onOpen();
  };

  const filterItems = (type: string) => {
    return studentData.filter((item) => item.type.toLowerCase() === type.toLowerCase());
  };

  const filteredUniversities = filterItems("university");
  const filteredLibraries = filterItems("library");
  const filteredCoachingCenters = filterItems("coaching center");

  const renderCards = (cards: StudentData[]) => {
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
            alt="Students Banner"
            className="banner-image"
            src="src/assets/students.jpg"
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
            STUDENTS
          </div>
        </div>

        {/* MustSees Section */}
        <div style={{ marginTop: '350px' }}>
          <MustSees />
        </div>
      <h3>Best-selling London sightseeing tours tickets</h3>
      <p>
        Join the best London tours to see more of the city and learn fun facts. With a whole variety of
        London sightseeing tours on offer, you can pick from guided or self-guided tours to explore at your
        own pace. Book our top picks below or browse all <a href="#">sightseeing tours</a>.
      </p>

        {/* Tabs Section */}
        <div className="tabs" style={{ marginTop: '50px', textAlign: 'center', display: 'flex', justifyContent: 'center', gap: '10px' }}>
          <Button className={`tab ${activeTab === "universities" ? "active" : ""}`} onClick={() => setActiveTab("universities")} style={{ backgroundColor: "#eb5a4e", color: "#19222b" }}>
            Universities
          </Button>
          <Button className={`tab ${activeTab === "libraries" ? "active" : ""}`} onClick={() => setActiveTab("libraries")} style={{ backgroundColor: "#eb5a4e", color: "#19222b" }}>
            Libraries
          </Button>
          <Button className={`tab ${activeTab === "coachingCenters" ? "active" : ""}`} onClick={() => setActiveTab("coachingCenters")} style={{ backgroundColor: "#eb5a4e", color: "#19222b" }}>
            Coaching Centers
          </Button>
        </div>

        {/* Cards Section */}
        <div style={{ marginTop: '20px' }}>
          {activeTab === "universities" && renderCards(filteredUniversities)}
          {activeTab === "libraries" && renderCards(filteredLibraries)}
          {activeTab === "coachingCenters" && renderCards(filteredCoachingCenters)}
        </div>
      </div>
      <Drawer isOpen={isOpen} onClose={onClose}>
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
            <p><strong>Description:</strong></p>
            <p>{selectedCard?.description}</p>
            <p><strong>Address:</strong></p>
            <p>{selectedCard?.address}</p>
            <p><strong>Details:</strong></p>
            <p>{selectedCard?.details}</p>
          </DrawerBody>
          <DrawerFooter>
            <Button color="danger" variant="flat" onClick={onClose}>
              Close
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
};

export default StudentsPage;
