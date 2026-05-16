/*import React, { useState } from 'react';
import ModalRanking from '../../components/Organism/modalRanking/modalRanking';

const test4: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
      nota: '',
      palabra: '',
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = event.target;
      setFormData((prevData) => ({
          ...prevData,
          [name]: value,
      }));
  };

  const handleKeyUp = (event: React.KeyboardEvent<HTMLInputElement>) => {
      // Handle key up events if necessary
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
      <div>
          <button onClick={openModal}>Open Modal</button>
          {isModalOpen && (
              <div className="modal-overlay">
                  <div className="modal-content">
                      <button onClick={closeModal} className="close-button">Close</button>
                      <ModalRanking formData={formData} handleChange={handleChange} handleKeyUp={handleKeyUp} />
                  </div>
              </div>
          )}
      </div>
  );
};

export default test4;*/
