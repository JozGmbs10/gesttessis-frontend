import React from 'react';

interface CardInfoProps {
  title: string;
  content: string | string[];
}

const InfoCard: React.FC<CardInfoProps> = ({ title, content }) => (
  <div className="card w-full text-black mx-auto">
    <div className="card-body text-start p-4">
      <h3 className="card-title text-base">{title}</h3>
      <p className="text-sm">{Array.isArray(content) ? content.join(", ") : content || "No disponible"}</p>
    </div>
  </div>
);

export default InfoCard;