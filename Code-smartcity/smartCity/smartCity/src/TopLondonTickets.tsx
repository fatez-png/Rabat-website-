import React from 'react';
import './TopLondonTickets.css'; // Add custom styles here

interface Tour {
  id: number;
  image: string;
  title: string;
  description: string;
  price: string;
  badge?: string;
}

const tours: Tour[] = [
  {
    id: 1,
    image: 'src/assets/tiles.jpg', // Use the specified image path
    title: 'Hop-on hop-off Bus Tour',
    description:
      "See the capital's epic landmarks from your seat and enjoy unlimited travel around London.",
    price: 'From £39.00',
    badge: 'Extra 24 hours free',
  },
  {
    id: 2,
    image: 'src/assets/tiles.jpg', // Use the specified image path
    title: 'Total London Experience',
    description: 'Tick off St Paul’s Cathedral, the London Eye and the Tower of London in one day.',
    price: 'From £129.00',
    badge: 'Extra 24 hours free',
  },
  {
    id: 3,
    image: 'src/assets/tiles.jpg', // Use the specified image path
    title: 'Windsor Castle, Bath and Stonehenge tour',
    description:
      'Explore three iconic and historical sites on a guided day trip from London.',
    price: 'From £85.00',
    badge: 'Extra 24 hours free',
  },
  {
    id: 4,
    image: 'src/assets/tiles.jpg', // Use the specified image path
    title: 'Jack The Ripper Tour',
    description: "Travel back in time as you follow in the footsteps of London's most infamous murderer.",
    price: 'From £15.00',
    badge: 'Extra 24 hours free',
  },
  {
    id: 5,
    image: 'src/assets/tiles.jpg', // Use the specified image path
    title: 'Afternoon tea bus tour',
    description: 'Combine a traditional English afternoon tea with a panoramic tour of London.',
    price: 'From £45.00',
    badge: 'Extra 24 hours free',
  },
  {
    id: 6,
    image: 'src/assets/tiles.jpg', // Use the specified image path
    title: 'City Cruises 24-hour river pass',
    description: 'Spot iconic sights as you roam along the Thames on a scenic river cruise.',
    price: 'From £24.00',
    badge: 'Extra 24 hours free',
  },
];

const TopLondonTickets: React.FC = () => {
  return (
    <div className="top-london-tickets">
      <div className="tour-cards">
        {tours.map((tour) => (
          <div key={tour.id} className="tour-card">
            {tour.badge && <div className="badge">{tour.badge}</div>}
            <img src={tour.image} alt={tour.title} className="tour-image" />
            <h4>{tour.title}</h4>
            <p>{tour.description}</p>
            <p className="price">{tour.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopLondonTickets;
