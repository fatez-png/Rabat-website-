import React from 'react';
import '../styling/successStories.css'; // Optional, for custom styling if needed

const SuccessStories = () => {
  const stories = [
    {
      title: "From Graduate to Manager: A Journey of Growth",
      description: "Ali started as an intern at a local tech firm and now leads a team of developers in Rabat.",
      image: "https://dirittoeaffari.it/wp-content/uploads/2020/12/Cosa-fa-un-manager.jpeg", // Placeholder for image URL
    },
    {
      title: "Making an Impact in Renewable Energy",
      description: "Sara's innovative ideas helped a Rabat-based company reduce energy costs by 30%.",
      image: "https://orsys-lemag.com/wp-content/uploads/2024/07/AdobeStock_552747075.webp", // Placeholder for image URL
    },
    {
      title: "Empowering Local Artisans Through E-commerce",
      description: "Kamal created a platform that connects Rabat's artisans with global markets.",
      image: "https://www.solimarinternational.com/wp-content/uploads/pexels-quang-nguyen-vinh-14023211-scaled.jpg", // Placeholder for image URL
    },
    {
      title: "Leading Innovation in Fintech",
      description: "Fatima established a fintech startup in Rabat, revolutionizing mobile payments.",
      image: "https://img.freepik.com/premium-photo/confident-businesswoman-wearing-hijab_975188-4334.jpg", // Placeholder for image URL
    },
    {
      title: "Championing Women in STEM",
      description: "Leila mentors young women in Rabat, inspiring the next generation of engineers.",
      image: "https://static.vecteezy.com/system/resources/previews/010/194/298/large_2x/beautiful-businesswoman-gives-report-presentation-to-her-business-colleagues-in-the-conference-room-she-shows-graphics-successful-female-business-professional-photo.jpg", // Placeholder for image URL
    },
  ];

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', margin: '20px 0' }}>
      {stories.map((story, index) => (
        <div
          key={index}
          style={{
            flex: '1 1 calc(33.33% - 20px)',
            position: 'relative',
            borderRadius: '10px',
            overflow: 'hidden',
          }}
        >
          <img
            src={story.image}
            alt={story.title}
            style={{
              width: '100%',
              height: '300px',
              objectFit: 'cover',
              filter: 'brightness(70%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '10px',
              left: '10px',
              color: '#fff',
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              padding: '10px',
              borderRadius: '5px',
            }}
          >
            <h3 style={{ margin: '0', fontSize: '18px', fontWeight: 'bold' }}>{story.title}</h3>
            <p style={{ margin: '5px 0 0', fontSize: '14px' }}>{story.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SuccessStories;
