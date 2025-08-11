import React from "react";
import styled from "styled-components";

const Container = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  justify-content: space-between;
  margin: 20px;
  color: #19222b;
`;

const Card = styled.div`
  position: relative;
  width: 280px; // Set width
  height: 280px; // Set height
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  color: #e5ded6; // Change background color
  cursor: pointer;
  &:hover .overlay {
    opacity: 1;
  }
`;

const Image = styled.img`
  width: 100%;
  height: 100%; // Ensure consistent height
  object-fit: cover;
  display: block;
  margin: 0 auto; // Center the image
`;

const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  color: #e5ded6;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center; // Center the text
  padding: 10px; // Add padding for better readability
  opacity: 0;
  transition: opacity 0.3s ease;
`;

const BusinessCard: React.FC<{ image: string; text: string }> = ({
  image,
  text,
}) => {
  return (
    <Card>
      <Image src={image} />
      <Overlay className="overlay">
        <h4 dangerouslySetInnerHTML={{ __html: text }} />
      </Overlay>
    </Card>
  );
};

const BusinessCards: React.FC = () => {
  return (
    <div>
      <Container>
        <BusinessCard
          image="https://mystartcircle.com/wp-content/uploads/2024/08/getty_529136403_312011.jpg"
          text="Foreign Investments: <strong>2.5 billion</strong> in foreign direct investment (FDI) flowing into the Rabat-Salé-Kénitra region in 2022."
        />
        <BusinessCard
          image="https://img.freepik.com/free-photo/industrial-designers-working-3d-model_23-2149370151.jpg"
          text="The city welcomed over <strong> 1 million </strong> visitors in 2023, contributing heavily to its tourism and hospitality sector. This influx supports more than <strong> 20,000 jobs </strong> in hotels, restaurants, and related businesses."
        />
        <BusinessCard
          image="https://media.istockphoto.com/id/184962061/photo/business-towers.jpg?s=612x612&w=0&k=20&c=gLQLQ9lnfW6OnJVe39r516vbZYupOoEPl7P_22Un6EM="
          text="Rabat is home to more than <strong> 50,000 </strong>registered companies, ranging from small and medium-sized enterprises (SMEs) to multinational corporations."
        />
        <BusinessCard
          image="https://www.aiib.org/en/news-events/media-center/blog/2020/_img/AIIB-blog-header_Infrastructure-Embracing-Technology-1200px.jpg"
          text="The Moroccan government has allocated <strong> MAD 3.2 billion (approximately $320 million) </strong> for infrastructure projects in Rabat through its Rabat City of Light initiative."
        />
      </Container>
    </div>
  );
};

export default BusinessCards;
