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
  color: #19222b; // Change background color
`;

const Image = styled.img`
  width: 100%;
  height: 180px; // Ensure consistent height
  object-fit: cover;
  display: block;
  margin: 0 auto; // Center the image
`;

const Badge = styled.div`
  position: absolute;
  top: 16px;
  left: 16px;
  background-color: #eb5a4e;
  color: #19222b;
  padding: 8px 12px;
  font-size: 14px;
  border-radius: 5px;
  font-weight: bold;
`;

const TextContainer = styled.div`
  position: absolute;
  bottom: 16px;
  left: 16px;
  color: #19222b; // Change text color
  font-size: 18px;
  font-weight: bold; // Make the title bold
`;

const MustSeeCard: React.FC<{ image: string; badgeText: string; title: string }> = ({
  image,
  badgeText,
  title,
}) => {
  return (
    <Card>
      <Image src={image} />
      <Badge>{badgeText}</Badge>
      <TextContainer>{title}</TextContainer>
    </Card>
  );
};

const MustSees: React.FC = () => {
  return (
    <div>
      <Container>
        <MustSeeCard
          image="https://images.stockcake.com/public/b/c/6/bc6efca8-1c07-4018-aa4d-e3256fc1c367_large/library-study-time-stockcake.jpg"
          badgeText="LEARN"
          title="Library Study Time"
        />
        <MustSeeCard
          image="https://abs.um6p.ma/wp-content/uploads/2023/03/New-campus.jpg"
          badgeText="EXPLORE"
          title="New Campus"
        />
        <MustSeeCard
          image="https://cdn.clarku.edu/wp-content/uploads/2020/08/life-at-clark-dana-hall.jpg"
          badgeText="LIVE"
          title="Life at Clark"
        />
        <MustSeeCard
          image="https://assets.weforum.org/article/image/_sNw0oZO6IQV_vLpSbxFnx44SN_obtJrNdbSk0_yFFk.JPG"
          badgeText="GROW"
          title="Growth Opportunities"
        />
      </Container>
    </div>
  );
};

export default MustSees;
